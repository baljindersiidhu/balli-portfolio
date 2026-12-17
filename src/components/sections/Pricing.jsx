import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Divider } from '@astryxdesign/core/Divider'
import { Grid } from '@astryxdesign/core/Grid'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { pricing } from '../../data/pricing'
import { site } from '../../data/site'
import { SHOW_PLACEHOLDERS } from '../../lib/utils'
import CheckList from '../ui/CheckList'
import PageSection from '../ui/PageSection'

/** Tell the contact form which package was chosen (pre-selects its budget field). */
const choose = (pkg) => window.dispatchEvent(new CustomEvent('balli:choose-package', { detail: `${pkg.name} package` }))

export default function Pricing() {
  return (
    <PageSection id="pricing" eyebrow="Pricing" title="Clear packages. A fixed quote before you pay." intro={pricing.note} variant="muted">
      <VStack gap={6}>
        <Grid columns={{ minWidth: 280, max: 3 }} gap={6}>
          {pricing.packages.map((pkg) => (
            <Card key={pkg.id} padding={6} elevation={pkg.highlighted ? 'med' : 'none'}>
              <VStack gap={4} height="100%">
                <VStack gap={2} hAlign="start">
                  <Badge label={pkg.highlighted ? 'Recommended' : `Package ${pricing.packages.indexOf(pkg) + 1}`} variant={pkg.highlighted ? 'green' : undefined} />
                  <Heading level={3} type="display-3">
                    {pkg.name}
                  </Heading>
                </VStack>
                <Text color="secondary">{pkg.suitableFor}</Text>
                <Divider />
                <VStack gap={0}>
                  <Text type="supporting" color="secondary">
                    Starting from
                  </Text>
                  <Text type="large" weight="bold">
                    {pkg.price ?? (SHOW_PLACEHOLDERS ? '[ADD PRICE]' : 'Quoted after your free mockup')}
                  </Text>
                </VStack>
                <CheckList items={pkg.features} />
                <VStack hAlign="stretch" style={{ marginTop: 'auto' }}>
                  <Button label={pkg.cta} variant={pkg.highlighted ? 'primary' : 'secondary'} href="/#contact" onClick={() => choose(pkg)} />
                </VStack>
              </VStack>
            </Card>
          ))}
        </Grid>
        <Text type="supporting" color="secondary">
          {pricing.paymentNote} Every project starts with a free homepage mockup. Questions? {site.email}
        </Text>
      </VStack>
    </PageSection>
  )
}
