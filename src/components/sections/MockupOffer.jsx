import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Grid } from '@astryxdesign/core/Grid'
import { HStack } from '@astryxdesign/core/HStack'
import { Section } from '@astryxdesign/core/Section'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { site } from '../../data/site'

/** The free-mockup offer as one highlighted card — used on the home page and at the end of each case study. */
export default function MockupOffer() {
  const o = site.mockupOffer
  return (
    <VStack as="aside" aria-label={o.label}>
      <Section variant="transparent" paddingBlock={6} paddingInline={6}>
        <Card variant="green" padding={8} maxWidth={1200} style={{ marginInline: 'auto', width: '100%' }}>
          <Grid columns={{ minWidth: 300, max: 2 }} gap={6} align="center">
            <VStack gap={2}>
              <Text type="label">{o.label} · No payment, no obligation</Text>
              <Heading level={2} type="display-2">
                {o.title}
              </Heading>
              <Text type="large" color="secondary" weight="normal">
                {o.body}
              </Text>
            </VStack>
            <HStack hAlign="end" wrap="wrap" gap={3}>
              <Button label={o.cta} variant="primary" size="lg" href="/#contact" />
            </HStack>
          </Grid>
        </Card>
      </Section>
    </VStack>
  )
}
