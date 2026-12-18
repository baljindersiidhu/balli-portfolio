import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import { Button } from '@astryxdesign/core/Button'
import { Divider } from '@astryxdesign/core/Divider'
import { Grid, GridSpan } from '@astryxdesign/core/Grid'
import { HStack } from '@astryxdesign/core/HStack'
import { Section } from '@astryxdesign/core/Section'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { projects } from '../../data/projects'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/useReducedMotion'
import RotatingText from '../reactbits/RotatingText'
import Media from '../ui/Media'
import HeroSpiral from './HeroSpiral'

const blossom = projects.find((p) => p.slug === 'blossom-landscaping')
const hiAmpere = projects.find((p) => p.slug === 'hi-ampere-electrical')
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

/** Astryx "Side Gallery" template: copy column beside a collage of real client screenshots. */
export default function Hero() {
  const h = site.hero
  const reduce = usePrefersReducedMotion()
  return (
    <VStack as="section" aria-labelledby="hero-title" style={{ position: 'relative', overflow: 'hidden', isolation: 'isolate' }}>
      <HeroSpiral />
      <Section variant="transparent" paddingBlock={10} paddingInline={6}>
        <Grid columns={{ minWidth: 360, max: 2, repeat: 'fit' }} gap={8} align="center" maxWidth={1200} style={{ marginInline: 'auto' }}>
          <VStack gap={6} vAlign="center">
            <VStack gap={3}>
              <Text type="label" color="accent">
                {site.name} — independent web developer
              </Text>
              <Heading level={1} type="display-1" id="hero-title">
                I build websites that help local businesses win more customers.
              </Heading>
              <Text type="large" color="secondary" weight="normal">
                {h.intro}
              </Text>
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
                      staggerDuration={0.02}
                      rotationInterval={2200}
                      mainClassName="hero-rotating"
                    />
                  )}
                </span>
              </Text>
            </VStack>

            <HStack gap={3} vAlign="center" wrap="wrap">
              <Button label={h.primaryCta.label} variant="primary" size="lg" href={`/${h.primaryCta.href}`} />
              <Button label={h.secondaryCta.label} variant="secondary" size="lg" href={`/${h.secondaryCta.href}`} />
            </HStack>

            <VStack gap={4}>
              <Divider />
              <HStack gap={6} wrap="wrap">
                <Fact value={`${liveClientSites} live`} label="client websites in Canada" />
                <Fact value="Free" label="homepage mockup first" />
                <Fact value="CA · US · AU" label="clients welcome" />
              </HStack>
            </VStack>
          </VStack>

          <Grid columns={4} gap={3}>
            <GridSpan columns={4}>
              <Media image={blossom.coverImage} ratio={16 / 10} eager sizes="(max-width: 1024px) 100vw, 560px" />
            </GridSpan>
            <Media image={blossom.mobileImage} ratio={9 / 16} sizes="(max-width: 768px) 25vw, 140px" />
            <Media image={hiAmpere.mobileImage} ratio={9 / 16} sizes="(max-width: 768px) 25vw, 140px" />
            <GridSpan columns={2}>
              <Media image={blossom.screenshots[0]} ratio={9 / 8} sizes="(max-width: 768px) 50vw, 280px" />
            </GridSpan>
          </Grid>
        </Grid>
      </Section>
    </VStack>
  )
}
