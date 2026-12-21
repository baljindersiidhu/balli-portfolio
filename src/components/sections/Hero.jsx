import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import { Button } from '@astryxdesign/core/Button'
import { Divider } from '@astryxdesign/core/Divider'
import { Grid } from '@astryxdesign/core/Grid'
import { HStack } from '@astryxdesign/core/HStack'
import { Section } from '@astryxdesign/core/Section'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { projects } from '../../data/projects'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import { useHeroMotion } from '../../hooks/useHeroMotion'
import { useRef } from 'react'
import RotatingText from '../reactbits/RotatingText'
import HeroSpiral from './HeroSpiral'
import HeroWall from './HeroWall'
import StarBorder from '../reactbits/StarBorder'
import CountUp from '../reactbits/CountUp'
import AppLink from '../layout/AppLink'
import MaskedHeading from '../reactbits/MaskedHeading'
import { useColorMode } from '../../hooks/useDecor'

const HEADLINE = 'I build websites that help local businesses win more customers.'
const liveClientSites = projects.filter((p) => p.kind === 'Client project' && p.status === 'live').length

/** True facts only — no invented numbers. */
function Fact({ value, label }) {
  return (
    <VStack gap={0}>
      <Text type="large" weight="bold">
        {value}
      </Text>
      <Text type="supporting" color="secondary">
        {label}
      </Text>
    </VStack>
  )
}

/** Astryx "Side Gallery" layout: copy column beside a drifting 3D wall of real client screenshots. */
export default function Hero() {
  const h = site.hero
  const rootRef = useRef(null)
  useHeroMotion(rootRef)
  const reduce = usePrefersReducedMotion()
  const dark = useColorMode() === 'dark'
  return (
    <VStack as="section" ref={rootRef} aria-labelledby="hero-title" style={{ position: 'relative', overflow: 'hidden', isolation: 'isolate' }}>
      <HeroSpiral />
      <Section variant="transparent" paddingBlock={10} paddingInline={6}>
        <Grid columns={{ minWidth: 360, max: 2, repeat: 'fit' }} gap={8} align="center" maxWidth={1200} style={{ marginInline: 'auto' }}>
          <VStack gap={6} vAlign="center">
            <VStack gap={3}>
              <div data-burst>
                <Text type="label" color="accent">
                  {site.name} — independent web developer
                </Text>
              </div>
              {/* The real heading is plain text (for search engines and screen readers);
                  the masked letters right after it are decoration only. */}
              <h1 id="hero-title" className="hero-title">
                <VisuallyHidden>{HEADLINE}</VisuallyHidden>
              </h1>
              <MaskedHeading
                tag="span"
                aria-hidden="true"
                className="hero-masked"
                text={HEADLINE}
                mediaType="image"
                src="/hero/heading-texture.webp"
                align="left"
                weight={700}
                tracking={-0.035}
                lineHeight={1.04}
                textScale={window.innerWidth < 760 ? 0.13 : 0.112}
                fillScale={1.3}
                parallax={30}
                drift={16}
                hoverZoom={0.06}
                brightness={dark ? 1.6 : 0.9}
                saturation={1.1}
                outline
                outlineWidth={dark ? 1.2 : 1}
                reveal="wipe"
                trigger="mount"
                duration={1.2}
                stagger={0.07}
              />
              <div data-burst>
              <Text type="large" color="secondary" weight="normal">
                {h.intro}
              </Text>
              </div>
              <div data-burst>
              <Text type="large" weight="semibold">
                <VisuallyHidden>{`${h.rotatingPrefix} ${h.rotating.join(', ')}`}</VisuallyHidden>
                <span aria-hidden="true">
                  {h.rotatingPrefix}{' '}
                  {reduce ? (
                    <Text type="inherit" color="accent">
                      {h.rotating[0]}
                    </Text>
                  ) : (
                    <RotatingText
                      texts={h.rotating}
                      splitBy="characters"
                      staggerDuration={0.015}
                      rotationInterval={2600}
                      transition={{ type: 'spring', damping: 28, stiffness: 420 }}
                      animatePresenceMode="popLayout"
                      mainClassName="hero-rotating"
                    />
                  )}
                </span>
              </Text>
              </div>
            </VStack>

            <div data-burst>
            <HStack gap={3} vAlign="center" wrap="wrap">
              {/* React Bits StarBorder: a star travels round the main call to action */}
              <StarBorder
                as={AppLink}
                href={`/${h.primaryCta.href}`}
                className="hero-cta"
                theme={dark ? 'dark' : 'light'}
                color={dark ? '#e3ebc8' : '#9cc23a'}
                backgroundColor={dark ? '#c0cba9' : '#3e481d'}
                textColor={dark ? '#1a1d14' : '#ffffff'}
                borderColor="transparent"
                radius={999}
                thickness={2}
                duration={4}
                glow={0.7}
              >
                {h.primaryCta.label}
              </StarBorder>
              <Button label={h.secondaryCta.label} variant="secondary" size="lg" href={`/${h.secondaryCta.href}`} />
            </HStack>
            </div>

            <VStack gap={4} data-burst>
              <Divider />
              <HStack gap={6} wrap="wrap">
                <Fact value={<><CountUp to={liveClientSites} from={0} duration={1.6} /> live</>} label="client websites in Canada" />
                <Fact value="Free" label="homepage mockup first" />
                <Fact value="CA · US · AU" label="clients welcome" />
              </HStack>
            </VStack>
          </VStack>

          <HeroWall />
        </Grid>
      </Section>
    </VStack>
  )
}
