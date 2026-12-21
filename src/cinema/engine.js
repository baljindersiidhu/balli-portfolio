/*
 * Cinematic home engine — written for this portfolio. The idea and techniques
 * (scroll-scrubbed camera paths per scene, full-screen shader transitions,
 * cursor fluid, chromatic aberration, vignette and grain) are inspired by the
 * "Northline Migration" reference; no code, models or images from it are used.
 *
 * One fixed WebGL canvas. Four scenes, each with its own camera and render target:
 *   1 Vortex    — real client screenshots orbit like a flock; the camera rises into it
 *   2 Work      — the camera flies past each project as a large floating screen
 *   3 Blueprint — the camera sinks through wireframe page layouts ("how I build")
 *   4 Outro     — calm drift behind the regular content
 * Transitions: 1→2 soft circle reveal, 2→3 tilted wipe, 3→4 magnifier zoom.
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

const V2 = THREE.Vector2
const V3 = THREE.Vector3
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const map = (v, a, b, c, d) => c + ((v - a) * (d - c)) / (b - a)
let seed = 11
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const rr = (a, b) => a + (b - a) * rnd()
const smooth = (x) => x * x * (3 - 2 * x)

export const PALETTES = {
  dark: { bg: '#12140e', fog: '#1a1d14', glow: '#c0cba9', ink: '#e3ebc8', line: '#8fa25a', vig: '#07080500', vigCol: '#070805', additive: true, grain: 0.12 },
  light: { bg: '#f1f0e2', fog: '#e9e8d6', glow: '#9cc23a', ink: '#3e481d', line: '#3e481d', vig: '#c9c8b2', vigCol: '#d6d5c0', additive: false, grain: 0.07 },
}

/* ------------------------------------------------------------------ shared materials */
const FS_VERT = 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'

function pointsMaterial(U, { opacity = 0.5, fall = 0 } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uColor: U.ink, uOpacity: { value: opacity }, uScale: U.pointScale, uTime: U.time, uFall: { value: fall }, uAdd: U.additive },
    vertexShader: `attribute float aSize;attribute vec3 aRand;uniform float uScale,uTime,uFall;varying float vFade;
      void main(){vec3 p=position;p.y-=uFall*uTime*(.4+aRand.x*.6);p.x+=sin(uTime*.3+aRand.y*6.28)*.25*uFall;
      if(uFall>0.)p.y=mod(p.y+aRand.z,aRand.z*2.)-aRand.z;
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aSize*uScale/-mv.z;
      vFade=smoothstep(.2,2.,-mv.z);}`,
    fragmentShader: `uniform vec3 uColor;uniform float uOpacity,uAdd;varying float vFade;
      void main(){float d=length(gl_PointCoord-.5)*2.;float a=(1.-smoothstep(.45,1.,d))*uOpacity*vFade;
      gl_FragColor=vec4(uColor,a);}`,
  })
}
function pointsGeo(n, fn) {
  const pos = new Float32Array(n * 3)
  const size = new Float32Array(n)
  const rand = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) {
    const o = fn(i)
    pos.set(o.p, i * 3)
    size[i] = o.s
    rand.set(o.r || [rnd(), rnd(), 1e4], i * 3)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
  g.setAttribute('aRand', new THREE.BufferAttribute(rand, 3))
  return g
}
function points(U, n, fn, opts) {
  const p = new THREE.Points(pointsGeo(n, fn), pointsMaterial(U, opts))
  p.frustumCulled = false
  return p
}

/** A "screen": an image on a rounded rectangle that fades into the fog with distance. */
function screenMaterial(U, tex, { radius = 0.04, aspect = 1.6, uv = [1, 1, 0, 0] } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: { tMap: { value: tex }, uFog: U.fog, uRadius: { value: radius }, uAspect: { value: aspect }, uNear: { value: 1.2 }, uFar: { value: 46 }, uLift: { value: 0 }, uUv: { value: new THREE.Vector4(...uv) } },
    vertexShader: 'varying vec2 vUv;varying float vDepth;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.);vDepth=-mv.z;gl_Position=projectionMatrix*mv;}',
    fragmentShader: `uniform sampler2D tMap;uniform vec3 uFog;uniform float uRadius,uAspect,uNear,uFar,uLift;uniform vec4 uUv;varying vec2 vUv;varying float vDepth;
      float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
      void main(){vec2 p=(vUv-.5)*vec2(uAspect,1.);float d=rbox(p,vec2(uAspect*.5,.5),uRadius);
      float a=1.-smoothstep(-.004,.004,d);vec3 c=texture2D(tMap,vUv*uUv.xy+uUv.zw).rgb*(1.+uLift);
      float f=smoothstep(uFar*.45,uFar,vDepth);c=mix(c,uFog,f*.9);a*=smoothstep(uNear*.4,uNear,vDepth);
      gl_FragColor=vec4(c,a);}`,
  })
}

/* ------------------------------------------------------------------ base scene */
class Scene {
  constructor(engine, { camPath, tgtPath, fov = 42, zOffset = 6, drift = true }) {
    this.e = engine
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(fov, engine.w / engine.h, 0.1, 600)
    this.camPath = new THREE.CatmullRomCurve3(camPath.map((p) => new V3(...p)))
    this.tgtPath = new THREE.CatmullRomCurve3(tgtPath.map((p) => new V3(...p)))
    this.rt = engine.makeRT()
    this.p = 0 // chapter progress 0..1 (scrubbed)
    this.push = 0 // extra dolly, used by the intro
    this.zOffset = zOffset
    this.drift = drift
    this.mouse = [new V2(), new V2()]
    this._e = new THREE.Euler()
    this._q = new THREE.Quaternion()
    this._t = new V3()
  }
  placeCamera(dt, nd) {
    const e = this.e
    const c = this.camera
    const k = smooth(clamp(this.p, 0, 1))
    this.camPath.getPointAt(k, c.position)
    this.tgtPath.getPointAt(k, this._t)
    c.lookAt(this._t)
    if (this.push) c.translateZ(this.push)
    if (!e.touch && !e.reduce) {
      this.mouse[0].lerp(e.pointer, Math.min(1, 0.04 * nd))
      this.mouse[1].lerp(e.pointer, Math.min(1, 0.028 * nd))
      if (this.drift) {
        const t = e.time * 0.35
        c.position.x += Math.sin(t * 1.3) * 0.06
        c.position.y += Math.sin(t * 0.9 + 1.7) * 0.05
      }
      c.translateZ(-this.zOffset)
      this._e.set(this.mouse[0].y * 0.035, -this.mouse[0].x * 0.035, 0)
      c.quaternion.multiply(this._q.setFromEuler(this._e))
      this._e.set(0, 0, (this.mouse[0].x - this.mouse[1].x) * -0.06)
      c.quaternion.multiply(this._q.setFromEuler(this._e))
      c.translateZ(this.zOffset)
    }
    c.updateMatrixWorld()
  }
  update(dt, nd) {
    this.placeCamera(dt, nd)
    this.animate(dt, nd)
  }
  animate() {}
  resize() {
    this.camera.aspect = this.e.w / this.e.h
    this.camera.fov = this.e.w / this.e.h < 1 ? 58 : 42
    this.camera.updateProjectionMatrix()
    this.rt.setSize(this.e.w * this.e.dpr, this.e.h * this.e.dpr)
  }
  background(U) {
    // soft gradient dome that follows the camera
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(300, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: { uBg: U.bg, uFog: U.fog, uGlow: U.glow, uGlowDir: { value: new V3(0, 0.6, -1).normalize() } },
        vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `uniform vec3 uBg,uFog,uGlow,uGlowDir;varying vec3 vD;void main(){
          vec3 c=mix(uFog,uBg,smoothstep(-.2,.7,abs(vD.y)));c+=uGlow*pow(max(dot(vD,uGlowDir),0.),5.)*.16;gl_FragColor=vec4(c,1.);}`,
      }),
    )
    m.renderOrder = -10
    m.onBeforeRender = (r, s, cam) => m.position.copy(cam.position)
    return m
  }
}

/* ------------------------------------------------------------------ 1. Vortex */
class Vortex extends Scene {
  constructor(engine, atlas) {
    super(engine, { camPath: [[0, -17, 7], [0, -11, 5], [0, -6.5, 3]], tgtPath: [[0, 0, 0], [0, 1.5, 0], [0, 4, 0]], zOffset: 14, drift: false })
    const U = engine.U
    const sc = this.scene
    sc.add(this.background(U))
    // bright opening above — the glow the cards circle round
    const halo = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uGlow: U.glow, uBg: U.bg, uTime: U.time },
        vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `uniform vec3 uGlow,uBg;uniform float uTime;varying vec2 vUv;void main(){vec2 p=vUv-.5;float r=length(p);
          float a=atan(p.y,p.x);float rays=.6+.4*pow(.5+.5*sin(a*14.+uTime*.08)*sin(a*23.-uTime*.05),3.);
          float g=(1.-smoothstep(0.,.5,r))*rays;gl_FragColor=vec4(mix(uBg,uGlow,.55),g*.85);}`,
      }),
    )
    halo.rotation.x = Math.PI / 2
    halo.position.y = 9
    sc.add(halo)
    // the flock of screenshots: one instanced plane, an atlas of 9 real screenshots
    const count = engine.mobile ? 110 : 220
    const geo = new THREE.PlaneGeometry(1.5, 0.975)
    const idx = new Float32Array(count)
    for (let i = 0; i < count; i++) idx[i] = Math.floor(rnd() * atlas.cells)
    geo.setAttribute('aCell', new THREE.InstancedBufferAttribute(idx, 1))
    const mat = new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      transparent: true,
      uniforms: { tAtlas: { value: atlas.texture }, uCols: { value: atlas.cols }, uRows: { value: atlas.rows }, uFog: U.fog },
      vertexShader: `attribute float aCell;uniform float uCols,uRows;varying vec2 vUv;varying float vD;varying vec2 vLocal;
        void main(){float cx=mod(aCell,uCols);float cy=floor(aCell/uCols);vLocal=uv;vUv=vec2((cx+uv.x)/uCols,1.-(cy+1.-uv.y)/uRows);
        vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `uniform sampler2D tAtlas;uniform vec3 uFog;varying vec2 vUv;varying float vD;varying vec2 vLocal;
        void main(){vec2 p=abs(vLocal-.5)*vec2(1.54,1.)-vec2(.77,.5)+.06;float d=length(max(p,0.))-.06;if(d>0.)discard;
        vec3 c=texture2D(tAtlas,vUv).rgb;c=mix(c,uFog,smoothstep(8.,30.,vD)*.85);gl_FragColor=vec4(c,smoothstep(2.,5.,vD));}`,
    })
    this.cards = new THREE.InstancedMesh(geo, mat, count)
    this.cards.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    this.cards.frustumCulled = false
    sc.add(this.cards)
    this.inst = []
    for (let i = 0; i < count; i++) this.inst.push({ u: rnd(), spd: rr(0.55, 1), r: rr(4.2, 7.6), y: rr(-4, 4), s: rr(0.35, 0.85), tilt: rr(-0.5, 0.5) })
    sc.add(points(U, engine.mobile ? 900 : 2000, () => ({ p: [rr(-12, 12), rr(-18, 6), rr(-12, 12)], s: rr(0.04, 0.12) }), { opacity: 0.55 }))
    this._m = new THREE.Matrix4()
    this._p = new V3()
    this._x = new V3()
    this._y = new V3()
    this._z = new V3()
    this.up = new V3(0, 1, 0)
  }
  animate() {
    const T = this.e.reduce ? 0 : this.e.time
    const cam = this.camera.position
    for (let i = 0; i < this.inst.length; i++) {
      const it = this.inst[i]
      const a = (it.u + T * 0.035 * it.spd) * Math.PI * 2
      const r = it.r + Math.sin(T * 0.4 + i) * 0.15
      this._p.set(Math.cos(a) * r, it.y + Math.sin(a * 2 + i) * 0.25, Math.sin(a) * r)
      // face the camera, rolled along the orbit
      this._z.subVectors(cam, this._p).normalize()
      this._x.crossVectors(this.up, this._z).normalize()
      this._y.crossVectors(this._z, this._x)
      this._m.makeBasis(this._x, this._y, this._z)
      this._m.multiply(new THREE.Matrix4().makeRotationZ(it.tilt + Math.sin(a) * 0.35))
      this._m.scale(this._x.setScalar(it.s))
      this._m.setPosition(this._p)
      this.cards.setMatrixAt(i, this._m)
    }
    this.cards.instanceMatrix.needsUpdate = true
  }
}

/* ------------------------------------------------------------------ 2. Work flight */
class Flight extends Scene {
  constructor(engine, shots) {
    super(engine, {
      camPath: [[0, 0.4, 8], [0.5, 0.3, -4], [-0.5, 0.1, -22], [0.5, 0.2, -42], [0, 0, -60], [0, 0, -66]],
      tgtPath: [[0, 0, -2], [0, 0, -14], [0, 0, -32], [0, 0, -52], [0, 0, -70], [0, 0, -78]],
      zOffset: 6,
    })
    const U = engine.U
    const sc = this.scene
    sc.add(this.background(U))
    this.screens = []
    const spots = [
      [-4.9, 0.2, -14, 0.55],
      [4.9, 0.3, -34, -0.55],
      [-4.7, 0, -54, 0.52],
    ]
    shots.forEach((s, i) => {
      // phones: screens closer to the centre and higher, so captions sit below them
      const [x, y, z, yaw] = engine.mobile ? [spots[i][0] * 0.3, spots[i][1] + 1.9, spots[i][2], spots[i][3] * 0.4] : spots[i]
      const w = engine.mobile ? 4.4 : 6.6
      const h = w / s.aspect
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), screenMaterial(U, s.texture, { aspect: s.aspect, radius: 0.025 }))
      mesh.position.set(x, y, z)
      mesh.rotation.y = yaw
      sc.add(mesh)
      // soft glow behind each screen
      const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(w * 1.6, h * 1.9),
        new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: { uGlow: U.glow },
          vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
          fragmentShader: 'uniform vec3 uGlow;varying vec2 vUv;void main(){vec2 p=(vUv-.5)*2.;float g=1.-smoothstep(.2,1.,length(p*vec2(.8,1.)));gl_FragColor=vec4(uGlow,g*.22);}',
        }),
      )
      glow.position.set(x * 1.06, y, z - 0.6)
      glow.rotation.y = yaw
      sc.add(glow)
      if (s.mobile) {
        const mw = w * 0.3
        const m = new THREE.Mesh(new THREE.PlaneGeometry(mw, mw / s.mobile.aspect), screenMaterial(U, s.mobile.texture, { aspect: s.mobile.aspect, radius: 0.06 }))
        m.position.set(engine.mobile ? x + (x < 0 ? 1.9 : -1.9) : x + (x < 0 ? w * 0.62 : -w * 0.62), y - 0.3, z + 2.2)
        m.rotation.y = -yaw * 0.6
        sc.add(m)
        this.screens.push({ mesh: m, base: m.position.y, ph: i * 2 + 1 })
      }
      this.screens.push({ mesh, base: y, ph: i * 2 })
    })
    sc.add(points(U, engine.mobile ? 1000 : 2400, () => ({ p: [rr(-9, 9), rr(-5, 5), rr(-80, 10)], s: rr(0.03, 0.09) }), { opacity: 0.5 }))
    // speed lines
    const lp = []
    for (let i = 0; i < 120; i++) {
      const x = rr(-9, 9)
      const y = rr(-5, 5)
      const z = rr(-80, 10)
      lp.push(x, y, z, x, y, z + rr(1.5, 5))
    }
    const lg = new THREE.BufferGeometry()
    lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3))
    this.lines = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: U.line.value, transparent: true, opacity: 0.18, depthWrite: false }))
    this.lineMat = this.lines.material
    sc.add(this.lines)
  }
  animate() {
    const T = this.e.reduce ? 0 : this.e.time
    for (const s of this.screens) s.mesh.position.y = s.base + Math.sin(T * 0.6 + s.ph) * 0.12
    this.lines.position.z = (T * 1.2) % 8
    this.lineMat.color.copy(this.e.U.line.value)
  }
}

/* ------------------------------------------------------------------ 3. Blueprint descent */
class Blueprint extends Scene {
  constructor(engine) {
    super(engine, { camPath: [[0, 26, 10], [0, 12, 8], [0, -2, 7], [0, -16, 6]], tgtPath: [[0, 18, 0], [0, 5, 0], [0, -9, 0], [0, -22, 0]], zOffset: 8 })
    const U = engine.U
    const sc = this.scene
    sc.add(this.background(U))
    this.layers = []
    const pts = []
    for (let k = 0; k < 6; k++) {
      const g = new THREE.Group()
      const lp = []
      const rect = (x, z, w, d) => {
        lp.push(x, 0, z, x + w, 0, z, x + w, 0, z, x + w, 0, z + d, x + w, 0, z + d, x, 0, z + d, x, 0, z + d, x, 0, z)
        for (let i = 0; i < 18; i++) {
          const t = rnd()
          const side = Math.floor(rnd() * 4)
          const px = side === 0 ? x + w * t : side === 1 ? x + w : side === 2 ? x + w * t : x
          const pz = side === 0 ? z : side === 1 ? z + d * t : side === 2 ? z + d : z + d * t
          pts.push({ p: [px, -k * 7 + 18, pz], s: rr(0.06, 0.16) })
        }
      }
      // a page layout: frame, nav bar, hero, three cards, footer — varied per layer
      const W = 9
      const D = 6
      rect(-W / 2, -D / 2, W, D)
      rect(-W / 2 + 0.3, -D / 2 + 0.3, W - 0.6, 0.45)
      const heroW = k % 2 ? W * 0.55 : W - 0.6
      rect(-W / 2 + 0.3, -D / 2 + 1, heroW, 1.8)
      if (k % 2) rect(-W / 2 + 0.6 + heroW, -D / 2 + 1, W - 0.9 - heroW, 1.8)
      for (let c = 0; c < 3; c++) rect(-W / 2 + 0.3 + c * ((W - 0.6) / 3), -D / 2 + 3.1, (W - 0.6) / 3 - 0.25, 1.6)
      rect(-W / 2 + 0.3, D / 2 - 0.8, W - 0.6, 0.5)
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3))
      const mat = new THREE.LineBasicMaterial({ color: U.line.value, transparent: true, opacity: 0.55, depthWrite: false })
      g.add(new THREE.LineSegments(geo, mat))
      g.position.y = -k * 7 + 18
      g.rotation.y = k * 0.35
      sc.add(g)
      this.layers.push({ g, mat, spin: (k % 2 ? 1 : -1) * 0.04 })
    }
    this.dots = points(U, pts.length, (i) => pts[i], { opacity: 0.85 })
    sc.add(this.dots)
    sc.add(points(U, engine.mobile ? 1200 : 2600, () => ({ p: [rr(-14, 14), rr(-30, 30), rr(-14, 14)], s: rr(0.03, 0.08), r: [rnd(), rnd(), 30] }), { opacity: 0.4, fall: 0.6 }))
  }
  animate(dt) {
    const T = this.e.reduce ? 0 : this.e.time
    this.layers.forEach((l, i) => {
      if (!this.e.reduce) l.g.rotation.y += l.spin * dt
      l.g.position.x = Math.sin(T * 0.2 + i) * 0.2
      l.mat.color.copy(this.e.U.line.value)
    })
  }
}

/* ------------------------------------------------------------------ 4. Outro */
class Outro extends Scene {
  constructor(engine, atlas) {
    super(engine, { camPath: [[0, 0, 12], [0, -0.5, 8]], tgtPath: [[0, 0, 0], [0, -1, 0]], zOffset: 8 })
    const U = engine.U
    const sc = this.scene
    sc.add(this.background(U))
    sc.add(points(U, engine.mobile ? 900 : 2200, () => ({ p: [rr(-14, 14), rr(-10, 10), rr(-20, 6)], s: rr(0.04, 0.12), r: [rnd(), rnd(), 10] }), { opacity: 0.5, fall: 0.25 }))
    this.cards = []
    for (let i = 0; i < 7; i++) {
      // one atlas cell per card (the shader samples a sub-rectangle of the shared atlas)
      const cell = i % atlas.cells
      const uv = [1 / atlas.cols, 1 / atlas.rows, (cell % atlas.cols) / atlas.cols, 1 - (Math.floor(cell / atlas.cols) + 1) / atlas.rows]
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.56), screenMaterial(U, atlas.texture, { aspect: 1.54, radius: 0.06, uv }))
      // upper half only: the closing text sits in the lower half of the screen
      m.position.set(rr(-9, 9), rr(0.6, 4.6), rr(-14, -4))
      m.rotation.set(rr(-0.2, 0.2), rr(-0.5, 0.5), rr(-0.15, 0.15))
      sc.add(m)
      this.cards.push({ m, base: m.position.clone(), ph: rnd() * 6.28 })
    }
  }
  animate() {
    const T = this.e.reduce ? 0 : this.e.time
    for (const c of this.cards) {
      c.m.position.y = c.base.y + Math.sin(T * 0.3 + c.ph) * 0.3
      c.m.rotation.z = Math.sin(T * 0.2 + c.ph) * 0.08
    }
  }
}

/* ------------------------------------------------------------------ transitions */
const PRE = 'varying vec2 vUv;uniform sampler2D uFrom,uTo;uniform float uP,uTime;uniform vec2 uRes;float map(float v,float a,float b,float c,float d){return c+(v-a)*(d-c)/(b-a);}'
const SH_CIRCLE = `${PRE}uniform float uSoft;void main(){vec4 a=texture2D(uFrom,vUv),b=texture2D(uTo,vUv);float asp=uRes.x/uRes.y;
  vec2 d=vUv-.5;d.x*=asp;float dist=length(d);float far=length(vec2(.5*max(asp,1.),.5));
  float r=map(uP,0.,1.,-uSoft,far+uSoft);float lum=dot(a.rgb,vec3(.2126,.7152,.0722));float s=uSoft-(1.-lum)*.25;
  gl_FragColor=mix(a,b,1.-smoothstep(r-s,r+s,dist));}`
const SH_TILT = `${PRE}uniform float uAngle;void main(){vec4 a=texture2D(uFrom,vUv),b=texture2D(uTo,vUv);
  float ang=map(clamp(uP,0.,.98),0.,.98,uAngle,0.);vec2 m=vec2(-(1.-vUv.x),vUv.y);
  vec2 c=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*m;float g=smoothstep(-.002,.002,c.y-uP*1.02);
  float edge=(1.-smoothstep(0.,.012,abs(c.y-uP*1.02)))*step(.001,uP)*step(uP,.999);
  gl_FragColor=mix(a,b,1.-g)+edge*.25;}`
const SH_MAG = `${PRE}uniform vec2 uOrigin;void main(){float asp=uRes.x/uRes.y;vec2 d=vUv-uOrigin;d.x*=asp;float dist=length(d);
  float far=length(vec2(max(uOrigin.x,1.-uOrigin.x)*asp,max(uOrigin.y,1.-uOrigin.y)));float r=uP*far;
  vec2 zf=(vUv-uOrigin)*mix(1.,.5,uP)+uOrigin;vec3 a=texture2D(uFrom,zf).rgb;
  float pinch=map(clamp(uP,.35,1.),.35,1.,.6,0.);vec2 q=vUv-uOrigin;float ql=length(q);
  vec2 tq=uOrigin+q*(1.-pinch*pow(ql,2.));float rip=cos(dist*40.-uTime*6.)*.006*(1.-uP)*smoothstep(0.,.2,uP);
  vec2 dir=dist>0.?normalize(vUv-uOrigin):vec2(0.);vec3 b=texture2D(uTo,(tq-uOrigin)*mix(.62,1.,uP)+uOrigin+dir*rip).rgb;
  float m=smoothstep(r-.06,r-.03,dist);gl_FragColor=vec4(mix(a,b,1.-m),1.);}`

/* ------------------------------------------------------------------ cursor fluid (stable fluids, small) */
class Fluid {
  constructor(engine) {
    this.e = engine
    const o = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }
    const asp = engine.w / engine.h
    const res = engine.mobile ? 96 : 144
    this.res = new V2(Math.round(res * Math.max(asp, 1)), Math.round(res / Math.min(asp, 1)))
    const mk = () => new THREE.WebGLRenderTarget(this.res.x, this.res.y, o)
    this.vel = [mk(), mk()]
    this.pres = [mk(), mk()]
    this.div = mk()
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
    this.scene = new THREE.Scene()
    this.scene.add(this.quad)
    const tx = { value: new V2(1 / this.res.x, 1 / this.res.y) }
    const M = (f, u) => new THREE.ShaderMaterial({ vertexShader: FS_VERT, fragmentShader: `varying vec2 vUv;uniform vec2 uTexel;${f}`, uniforms: { uTexel: tx, ...u }, depthTest: false })
    this.adv = M('uniform sampler2D uVel;uniform float uDt;void main(){vec2 v=texture2D(uVel,vUv).xy;gl_FragColor=vec4(texture2D(uVel,vUv-v*uDt*uTexel).xy*.965,0.,1.);}', { uVel: { value: null }, uDt: { value: 1 } })
    this.splat = M('uniform sampler2D uVel;uniform vec2 uPt,uF;uniform float uR,uAsp;void main(){vec2 d=vUv-uPt;d.x*=uAsp;gl_FragColor=vec4(texture2D(uVel,vUv).xy+uF*exp(-dot(d,d)/(uR*uR)),0.,1.);}', { uVel: { value: null }, uPt: { value: new V2() }, uF: { value: new V2() }, uR: { value: 0.05 }, uAsp: { value: asp } })
    this.dv = M('uniform sampler2D uVel;void main(){float l=texture2D(uVel,vUv-vec2(uTexel.x,0.)).x,r=texture2D(uVel,vUv+vec2(uTexel.x,0.)).x,b=texture2D(uVel,vUv-vec2(0.,uTexel.y)).y,t=texture2D(uVel,vUv+vec2(0.,uTexel.y)).y;gl_FragColor=vec4(.5*(r-l+t-b),0.,0.,1.);}', { uVel: { value: null } })
    this.jac = M('uniform sampler2D uP,uDiv;void main(){float l=texture2D(uP,vUv-vec2(uTexel.x,0.)).x,r=texture2D(uP,vUv+vec2(uTexel.x,0.)).x,b=texture2D(uP,vUv-vec2(0.,uTexel.y)).x,t=texture2D(uP,vUv+vec2(0.,uTexel.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(uDiv,vUv).x)*.25*.99,0.,0.,1.);}', { uP: { value: null }, uDiv: { value: null } })
    this.grad = M('uniform sampler2D uP,uVel;void main(){float l=texture2D(uP,vUv-vec2(uTexel.x,0.)).x,r=texture2D(uP,vUv+vec2(uTexel.x,0.)).x,b=texture2D(uP,vUv-vec2(0.,uTexel.y)).x,t=texture2D(uP,vUv+vec2(0.,uTexel.y)).x;gl_FragColor=vec4(texture2D(uVel,vUv).xy-.5*vec2(r-l,t-b),0.,1.);}', { uP: { value: null }, uVel: { value: null } })
    this.last = new V2(-1, -1)
  }
  pass(mat, target) {
    this.quad.material = mat
    this.e.renderer.setRenderTarget(target)
    this.e.renderer.render(this.scene, this.cam)
  }
  update(nd) {
    const e = this.e
    const swap = (a) => a.reverse()
    this.adv.uniforms.uVel.value = this.vel[0].texture
    this.adv.uniforms.uDt.value = nd
    this.pass(this.adv, this.vel[1])
    swap(this.vel)
    if (e.pointerMoved && this.last.x >= 0) {
      const dx = (e.px.x - this.last.x) / e.w
      const dy = -(e.px.y - this.last.y) / e.h
      if (dx || dy) {
        const u = this.splat.uniforms
        u.uVel.value = this.vel[0].texture
        u.uPt.value.set(e.px.x / e.w, 1 - e.px.y / e.h)
        u.uF.value.set(dx * 400, dy * 400)
        this.pass(this.splat, this.vel[1])
        swap(this.vel)
      }
    }
    if (e.px.x >= 0) this.last.copy(e.px)
    e.pointerMoved = false
    this.dv.uniforms.uVel.value = this.vel[0].texture
    this.pass(this.dv, this.div)
    this.jac.uniforms.uDiv.value = this.div.texture
    for (let i = 0; i < 10; i++) {
      this.jac.uniforms.uP.value = this.pres[0].texture
      this.pass(this.jac, this.pres[1])
      swap(this.pres)
    }
    this.grad.uniforms.uP.value = this.pres[0].texture
    this.grad.uniforms.uVel.value = this.vel[0].texture
    this.pass(this.grad, this.vel[1])
    swap(this.vel)
  }
  get texture() {
    return this.vel[0].texture
  }
  dispose() {
    ;[...this.vel, ...this.pres, this.div].forEach((t) => t.dispose())
  }
}

/* ------------------------------------------------------------------ text blocks */
const lines = (el) => (el ? (el.querySelectorAll('.l').length ? [...el.querySelectorAll('.l')] : [el]) : [])
class Block {
  /** A DOM text block whose entrance/exit is driven by a chapter's progress. */
  constructor(el, { at, inn = 0.12, out = 0.12, hold = 0.04, kind = 'std' }) {
    this.el = el
    this.at = at
    this.inn = inn
    this.out = out
    this.hold = hold
    const tl = (this.tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } }))
    const t = el.querySelector('.cb-t')
    const rest = [...el.querySelectorAll('.cb-k, .cb-p, .cb-btns')]
    const scrim = el.querySelector(':scope > .cb-scrim')
    if (kind === 'landing') {
      const inner = el.querySelector('.cb-inner')
      tl.fromTo(inner, { scale: 0.86 }, { scale: 1.08, duration: 1 }, 0)
        .fromTo(inner, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.33 }, 0)
        .to(inner, { autoAlpha: 0, duration: 0.33 }, 0.666)
      if (scrim) tl.fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.33 }, 0).to(scrim, { autoAlpha: 0, duration: 0.33 }, 0.666)
      const prompt = el.closest('.cinema')?.querySelector('.cinema-prompt')
      if (prompt) tl.fromTo(prompt, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25, immediateRender: false }, 0.6)
    } else {
      tl.fromTo(lines(t), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.1 }, 0)
      rest.forEach((r, i) => tl.fromTo(r, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'expo.out' }, 0.2 + i * 0.12))
      if (scrim) tl.fromTo(scrim, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 0)
      tl.addLabel('half', '>')
      tl.to([t, ...rest], { autoAlpha: 0, y: -16, duration: tl.labels.half, ease: 'power1.in' })
      if (scrim) tl.to(scrim, { autoAlpha: 0, duration: tl.labels.half }, 'half')
      gsap.set(t, { autoAlpha: 1 })
    }
    tl.progress(1).progress(0)
  }
  set(p) {
    const s = this.at
    const a = this.inn <= 0 ? 0.5 : clamp(map(p, s - this.inn, s, 0, 0.5), 0, 0.5)
    const b = clamp(map(p, s + this.hold, s + this.hold + this.out, 0, 0.5), 0, 0.5)
    this.tl.progress(a + b)
  }
}

/* ------------------------------------------------------------------ engine */
export async function createCinema({ canvas, root, mode, reduce, assets, onProgress }) {
  const e = {
    w: window.innerWidth,
    h: window.innerHeight,
    touch: window.matchMedia('(hover: none)').matches,
    mobile: window.innerWidth < 760,
    reduce,
    time: 0,
    pointer: new V2(),
    px: new V2(-1, -1),
    pointerMoved: false,
  }
  e.dpr = Math.min(window.devicePixelRatio || 1, e.mobile ? 1.5 : 1.35)
  const renderer = (e.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' }))
  renderer.setPixelRatio(e.dpr)
  renderer.setSize(e.w, e.h, false)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  e.makeRT = () => new THREE.WebGLRenderTarget(e.w * e.dpr, e.h * e.dpr, { type: THREE.HalfFloatType, depthBuffer: true })

  const pal = () => PALETTES[e.mode]
  e.mode = mode
  e.U = {
    time: { value: 0 },
    bg: { value: new THREE.Color() },
    fog: { value: new THREE.Color() },
    glow: { value: new THREE.Color() },
    ink: { value: new THREE.Color() },
    line: { value: new THREE.Color() },
    additive: { value: 1 },
    pointScale: { value: (e.h * e.dpr) / 2 },
  }
  const applyPalette = () => {
    const p = pal()
    e.U.bg.value.set(p.bg)
    e.U.fog.value.set(p.fog)
    e.U.glow.value.set(p.glow)
    e.U.ink.value.set(p.ink)
    e.U.line.value.set(p.line)
    e.U.additive.value = p.additive ? 1 : 0
  }
  applyPalette()

  /* ---- textures: a 3×3 atlas of real screenshot tiles + the project covers */
  const loader = new THREE.TextureLoader()
  let loaded = 0
  const total = assets.tiles.length + assets.shots.length * 2
  const bump = () => onProgress?.(++loaded / total)
  const loadImg = (src) =>
    new Promise((res) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        bump()
        res(img)
      }
      img.onerror = () => {
        bump()
        res(null)
      }
      img.src = src
    })
  const tiles = await Promise.all(assets.tiles.map(loadImg))
  const cols = 3
  const rows = Math.ceil(tiles.length / cols)
  const cw = 480
  const ch = 312
  const atlasCanvas = document.createElement('canvas')
  atlasCanvas.width = cw * cols
  atlasCanvas.height = ch * rows
  const ctx = atlasCanvas.getContext('2d')
  tiles.forEach((img, i) => img && ctx.drawImage(img, (i % cols) * cw, Math.floor(i / cols) * ch, cw, ch))
  const atlasTex = new THREE.CanvasTexture(atlasCanvas)
  atlasTex.colorSpace = THREE.SRGBColorSpace
  atlasTex.anisotropy = 4
  const atlas = { texture: atlasTex, cols, rows, cells: tiles.filter(Boolean).length }

  const loadTex = async (src) => {
    if (!src) return null
    const t = await loader.loadAsync(src).catch(() => null)
    bump()
    if (t) {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 4
    }
    return t
  }
  const shots = []
  for (const s of assets.shots) {
    let texture = s.cover ? await loadTex(s.cover.src) : (bump(), null)
    let aspect = s.cover ? s.cover.width / s.cover.height : 1.6
    if (!texture) {
      // no screenshot yet (e.g. Shop With Balli): draw a title card instead
      const c = document.createElement('canvas')
      c.width = 1280
      c.height = 800
      const g = c.getContext('2d')
      const p = pal()
      g.fillStyle = p.fog
      g.fillRect(0, 0, 1280, 800)
      g.fillStyle = p.ink
      g.font = '700 110px "Bricolage Grotesque Variable", sans-serif'
      g.fillText(s.title, 90, 400)
      g.font = '500 40px "DM Sans Variable", "DM Sans", sans-serif'
      g.fillText(s.kind, 94, 480)
      texture = new THREE.CanvasTexture(c)
      texture.colorSpace = THREE.SRGBColorSpace
      aspect = 1.6
    }
    let mobile = null
    if (s.mobileImage) {
      const mt = await loadTex(s.mobileImage.src)
      if (mt) mobile = { texture: mt, aspect: s.mobileImage.width / s.mobileImage.height }
    } else bump()
    shots.push({ texture, aspect, mobile })
  }

  /* ---- scenes, transitions, post */
  const scenes = [new Vortex(e, atlas), new Flight(e, shots), new Blueprint(e), new Outro(e, atlas)]
  scenes.forEach((s) => s.resize())
  const res = { value: new V2(e.w, e.h) }
  const tMat = (frag, extra) =>
    new THREE.ShaderMaterial({ vertexShader: FS_VERT, fragmentShader: frag, depthTest: false, depthWrite: false, uniforms: { uFrom: { value: null }, uTo: { value: null }, uP: { value: 0 }, uTime: e.U.time, uRes: res, ...extra } })
  const magOrigin = new V2(0.5, 0.5)
  const transitions = [
    { a: 0, b: 1, mat: tMat(SH_CIRCLE, { uSoft: { value: 0.4 } }), p: 0 },
    { a: 1, b: 2, mat: tMat(SH_TILT, { uAngle: { value: 0.23 } }), p: 0 },
    { a: 2, b: 3, mat: tMat(SH_MAG, { uOrigin: { value: magOrigin } }), p: 0 },
  ]
  transitions.forEach((t) => {
    t.mat.uniforms.uFrom.value = scenes[t.a].rt.texture
    t.mat.uniforms.uTo.value = scenes[t.b].rt.texture
  })
  const fluid = e.touch || reduce ? null : new Fluid(e)
  let compRT = e.makeRT()
  const quadScene = new THREE.Scene()
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
  quadScene.add(quad)
  const ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const post = new THREE.ShaderMaterial({
    vertexShader: FS_VERT,
    depthTest: false,
    uniforms: { tScene: { value: null }, tFluid: { value: null }, uFluid: { value: fluid ? 1 : 0 }, uTime: e.U.time, uRes: res, uVig: { value: 0.5 }, uVigCol: { value: new THREE.Color() }, uGrain: { value: 0.1 }, uCA: { value: -0.045 } },
    fragmentShader: `varying vec2 vUv;uniform sampler2D tScene,tFluid;uniform float uFluid,uTime,uVig,uGrain,uCA;uniform vec2 uRes;uniform vec3 uVigCol;
      float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 fl=uFluid>.5?texture2D(tFluid,vUv).xy:vec2(0.);float fm=length(fl);vec2 uv=vUv-(fm>1e-4?fl/fm:vec2(0.))*min(fm,1.)*.02;
        vec2 d=uv-.5;float r2=dot(d,d);vec3 c=vec3(0.),ws=vec3(0.);
        for(int i=0;i<5;i++){float t=float(i)/4.;vec3 w=vec3(1.-t,1.-abs(t-.5)*2.,t);c+=texture2D(tScene,.5+d*(1.+uCA*r2*t)).rgb*w;ws+=w;}
        c/=ws;c+=min(fm,1.)*.03;c=pow(clamp(c,0.,1.),vec3(1./2.2));
        float v=(1.-smoothstep(.25,.9,length(vUv-.5)*1.15));c=mix(uVigCol,c,mix(1.,v,uVig));
        float g=hash(vUv*uRes+fract(uTime*7.3)*91.)-.5;c+=g*uGrain;gl_FragColor=vec4(c,1.);}`,
  })
  const vignettes = [0.55, 0.35, 0.45, 0.5]

  /* ---- smooth scroll + scrubbed chapters */
  const lenis = reduce ? null : new Lenis({ duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true })
  const tick = (t) => lenis?.raf(t * 1000)
  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.__lenis = lenis
  }
  const chapters = [...root.querySelectorAll('section.cinema-chapter')]
  const layers = [...root.querySelectorAll('[data-layer]')]
  const triggers = []
  chapters.forEach((ch, i) => {
    const s = scenes[i]
    const st = ScrollTrigger.create({
      trigger: ch,
      start: i === 0 ? 'top top' : 'top bottom',
      end: i === chapters.length - 1 ? 'bottom bottom' : 'bottom top',
      onUpdate: (self) => gsap.to(s, { p: self.progress, duration: reduce ? 0 : 1.2, ease: 'power3.out', overwrite: true }),
    })
    triggers.push(st)
  })
  // Each chapter's text layer is shown while the scroll position is inside that chapter.
  // Worked out from the position every frame (not from toggle callbacks), so fast flicks,
  // jumps and the iPhone's bounce above the top can never leave the hero text switched off.
  const chapterTriggers = triggers.slice()
  const shown = layers.map(() => null)
  const syncLayers = () => {
    const y = window.scrollY
    layers.forEach((layer, i) => {
      const st = chapterTriggers[i]
      if (!st) return
      // the first layer stays on above the top; the last stays on until the content sheet covers it
      const on = (i === 0 || y >= st.start) && (i === layers.length - 1 || y < st.end)
      if (on !== shown[i]) {
        shown[i] = on
        gsap.set(layer, { autoAlpha: on ? 1 : 0 })
      }
    })
  }
  syncLayers()
  transitions.forEach((t, i) => {
    const to = chapters[t.b]
    triggers.push(
      ScrollTrigger.create({
        trigger: to,
        start: i === 2 ? 'top 110%' : 'top 75%',
        end: i === 2 ? 'top -10%' : 'top -60%',
        onUpdate: (self) => gsap.to(t, { p: self.progress, duration: reduce ? 0 : 1, ease: 'power2.out', overwrite: true }),
      }),
    )
  })
  // The content sheet below the film: once it covers the screen, stop rendering.
  let covered = false
  const sheet = root.querySelector('[data-sheet]')
  if (sheet) triggers.push(ScrollTrigger.create({ trigger: sheet, start: 'top top', onToggle: (self) => (covered = self.isActive) }))

  /* ---- text blocks */
  const blocks = [...root.querySelectorAll('[data-block]')].map((el) => {
    const d = el.dataset
    return { ch: +d.chapter, b: new Block(el, { at: +d.at, inn: +(d.in ?? 0.12), out: +(d.out ?? 0.12), hold: +(d.hold ?? 0.04), kind: d.kind }) }
  })

  /* ---- magnifier UI (transition 3 → 4) */
  const magEl = root.querySelector('[data-magnifier]')
  let magTl = null
  const placeMag = () => {
    if (!magEl) return
    const r = magEl.getBoundingClientRect()
    magOrigin.set((r.left + r.width / 2) / e.w, 1 - (r.top + r.height / 2) / e.h)
  }
  if (magEl) {
    const q = (s) => magEl.querySelector(s)
    magTl = gsap
      .timeline({ paused: true })
      .fromTo(magEl, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0)
      .fromTo(q('.mag-cross'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3 }, 0)
      .fromTo(q('.mag-c1'), { rotate: 33, scale: 0, transformOrigin: '50% 50%' }, { rotate: 0, scale: 1, duration: 0.35 }, 0)
      .fromTo(q('.mag-c2'), { rotate: -33, scale: 0, transformOrigin: '50% 50%' }, { rotate: 0, scale: 1, duration: 0.35 }, 0.05)
      .fromTo(q('.mag-label'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.2)
      .to(q('.mag-label'), { autoAlpha: 0, duration: 0.05 }, 0.5)
      .to(magEl, { autoAlpha: 0, scale: 2, duration: 0.15, ease: 'sine.in' }, 0.5)
      .to({}, { duration: 0.5 }, 0.5)
  }

  /* ---- input */
  const onMove = (ev) => {
    e.pointer.set((ev.clientX / e.w) * 2 - 1, -(ev.clientY / e.h) * 2 + 1)
    e.px.set(ev.clientX, ev.clientY)
    e.pointerMoved = true
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  // Phones resize the viewport whenever the address bar shows or hides; only a width
  // change (rotation, window resize) needs ScrollTrigger to re-measure the page.
  ScrollTrigger.config({ ignoreMobileResize: true })
  let lastW = window.innerWidth
  const onResize = () => {
    const widthChanged = window.innerWidth !== lastW
    lastW = window.innerWidth
    e.w = window.innerWidth
    e.h = window.innerHeight
    renderer.setSize(e.w, e.h, false)
    res.value.set(e.w, e.h)
    e.U.pointScale.value = (e.h * e.dpr) / 2
    scenes.forEach((s) => s.resize())
    compRT.setSize(e.w * e.dpr, e.h * e.dpr)
    placeMag()
    if (widthChanged) ScrollTrigger.refresh()
  }
  window.addEventListener('resize', onResize)
  placeMag()

  /* ---- loop */
  let last = performance.now()
  let alive = true
  let raf = 0
  const frame = () => {
    if (!alive) return
    raf = requestAnimationFrame(frame)
    const now = performance.now()
    const dt = Math.min((now - last) / 1000, 0.1)
    last = now
    syncLayers()
    if (covered || document.hidden) return
    const nd = dt / 0.016
    e.time += dt
    e.U.time.value = e.time
    const mid = transitions.find((t) => t.p > 0.001 && t.p < 0.999)
    let current
    if (!mid) {
      const idx = transitions.findIndex((t) => t.p <= 0.001)
      current = idx === -1 ? scenes.length - 1 : transitions[idx].a
    }
    const live = mid ? [mid.a, mid.b] : [current]
    for (const b of blocks) if (!(e.introRunning && b.b.el.dataset.kind === 'landing')) b.b.set(scenes[b.ch].p)
    if (magTl) magTl.progress(clamp(transitions[2].p * 1, 0, 1))
    fluid?.update(nd)
    for (const i of live) {
      scenes[i].update(dt, nd)
      renderer.setRenderTarget(scenes[i].rt)
      renderer.render(scenes[i].scene, scenes[i].camera)
    }
    let tex
    if (mid) {
      mid.mat.uniforms.uP.value = mid.p
      quad.material = mid.mat
      renderer.setRenderTarget(compRT)
      renderer.render(quadScene, ortho)
      tex = compRT.texture
      post.uniforms.uVig.value = THREE.MathUtils.lerp(vignettes[mid.a], vignettes[mid.b], mid.p)
    } else {
      tex = scenes[current].rt.texture
      post.uniforms.uVig.value = vignettes[current]
    }
    const p = pal()
    post.uniforms.tScene.value = tex
    post.uniforms.tFluid.value = fluid?.texture ?? null
    post.uniforms.uVigCol.value.set(p.vigCol)
    post.uniforms.uGrain.value = p.grain
    quad.material = post
    renderer.setRenderTarget(null)
    renderer.render(quadScene, ortho)
  }
  frame()
  ScrollTrigger.refresh()

  return {
    lenis,
    setMode(m) {
      e.mode = m
      applyPalette()
    },
    /** Landing reveal + camera push, played once after loading. */
    intro() {
      const landing = blocks.find((b) => b.b.el.dataset.kind === 'landing')
      if (reduce || !landing) {
        landing?.b.tl.progress(0.5)
        return
      }
      e.introRunning = true
      lenis?.stop()
      document.documentElement.classList.add('cinema-lock')
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo(scenes[0], { push: 4 }, { push: 0, duration: 3 }, 0)
        .fromTo(landing.b.tl, { progress: 0 }, { progress: 0.5, duration: 2.4 }, 0.3)
        .call(() => {
          e.introRunning = false
          document.documentElement.classList.remove('cinema-lock')
          lenis?.start()
        }, null, 1.8)
      return tl
    },
    destroy() {
      alive = false
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', onResize)
      triggers.forEach((t) => t.kill())
      blocks.forEach((b) => b.b.tl.kill())
      magTl?.kill()
      if (lenis) {
        gsap.ticker.remove(tick)
        lenis.destroy()
        if (window.__lenis === lenis) delete window.__lenis
      }
      fluid?.dispose()
      compRT.dispose()
      scenes.forEach((s) => {
        s.rt.dispose()
        s.scene.traverse((o) => {
          o.geometry?.dispose?.()
          const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
          mats.forEach((m) => m.dispose?.())
        })
      })
      atlasTex.dispose()
      renderer.dispose()
      renderer.forceContextLoss?.()
      canvas.remove() // this engine owned its canvas
    },
  }
}

