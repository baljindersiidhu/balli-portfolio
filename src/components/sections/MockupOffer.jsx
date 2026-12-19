import ShinyText from '../reactbits/ShinyText'
import { useColorMode } from '../../hooks/useDecor'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Grid } from '@astryxdesign/core/Grid'
import { HStack } from '@astryxdesign/core/HStack'
import { Section } from '@astryxdesign/core/Section'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { site } from '../../data/site'
import OfferASCII from './OfferASCII'

/** The free-mockup offer as one highlighted card — used on the home page and at the end of each case study. */
export default function MockupOffer() {
  const o = site.mockupOffer
  const dark = useColorMode() === 'dark'
  return (
    <VStack as="aside" aria-label={o.label}>
      <Section variant="transparent" paddingBlock={6} paddingInline={6}>
        <Card variant="green" padding={6} maxWidth={1200} style={{ marginInline: 'auto', width: '100%', position: 'relative', overflow: 'hidden', isolation: 'isolate' }}>
          <OfferASCII />
          <Grid columns={{ minWidth: 300, max: 2 }} gap={6} align="center" style={{ position: 'relative', minHeight: 220 }}>
            <VStack gap={2}>
              <Text type="label">
                {/* React Bits ShinyText: a light sweep across the label */}
                <ShinyText text={`${o.label} · No payment, no obligation`} color="currentColor" shineColor={dark ? '#ffffff' : '#9cc23a'} speed={3} delay={1.5} />
              </Text>
              <Heading level={2} type="display-2" id="offer-title">
                {o.title}
              </Heading>
              <Text type="large" color="secondary" weight="normal">
                {o.body}
              </Text>
            </VStack>
            <HStack hAlign="center" vAlign="center" wrap="wrap" gap={3} style={{ minHeight: 240 }}>
              <Button label={o.cta} variant="primary" size="lg" href="/#contact" />
            </HStack>
          </Grid>
        </Card>
      </Section>
    </VStack>
  )
}
