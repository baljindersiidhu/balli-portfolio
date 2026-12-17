/**
 * Installs React Bits components from the official React Bits registry files
 * (the same JSON that `npx shadcn@latest add https://reactbits.dev/r/<Name>-JS-TW`
 * downloads). Writes each file unchanged into src/components/reactbits/.
 *
 *   node scripts/add-reactbits.mjs RotatingText ScrollVelocity VariableProximity Magnet
 *
 * Source: https://github.com/DavidHDev/react-bits (MIT).
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const BASES = [
  'https://reactbits.dev/r',
  'https://raw.githubusercontent.com/DavidHDev/react-bits/main/public/r',
]
const names = process.argv.slice(2)
if (!names.length) {
  console.error('Usage: node scripts/add-reactbits.mjs <ComponentName> [...]')
  process.exit(1)
}
for (const name of names) {
  let item = null
  for (const base of BASES) {
    try {
      const res = await fetch(`${base}/${name}-JS-TW.json`)
      if (res.ok) {
        item = await res.json()
        console.log(`✓ ${name} from ${base}`)
        break
      }
    } catch {
      /* try next */
    }
  }
  if (!item) throw new Error(`Could not download ${name}`)
  for (const f of item.files) {
    const file = join('src/components/reactbits', f.path.split('/').pop())
    await mkdir('src/components/reactbits', { recursive: true })
    await writeFile(file, f.content)
    console.log(`  → ${file}`)
  }
  if (item.dependencies?.length) console.log(`  needs: ${item.dependencies.join(', ')}`)
}
