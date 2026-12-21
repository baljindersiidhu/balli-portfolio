import { flyChip } from '../../lib/motion'
import SpotlightCard from '../reactbits/SpotlightCard'
import { useColorMode } from '../../hooks/useDecor'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Divider } from '@astryxdesign/core/Divider'
import { Grid } from '@astryxdesign/core/Grid'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { pricing } from '../../data/pricing'
import { site } from '../../data/site'
import { SHOW_PLACEHOLDERS } from '../../lib/utils'
import BgVideo from '../ui/BgVideo'
import CheckList from '../ui/CheckList'
import PageSection from '../ui/PageSection'

/** Tell the contact form which package was chosen (pre-selects its budget field). */
const choose = (pkg) => window.dispatchEvent(new CustomEvent('balli:choose-package', { detail: `${pkg.name} package` }))

export default function Pricing() {
  const dark = useColorMode() === 'dark'
  return (
    <PageSection id="pricing" eyebrow="Pricing" title="Clear packages. A fixed quote before you pay." intro={pricing.note} variant="muted" backdrop={<BgVideo src="/media/silk.mp4" poster="/media/silk-poster.webp" variant="silk" />}>
      <VStack gap={6}>
        <Grid columns={{ minWidth: 280, max: 3 }} gap={6}>
          {pricing.packages.map((pkg) => (
            // React Bits SpotlightCard: a soft light follows the cursor across the card
            <SpotlightCard key={pkg.id} theme={dark ? 'dark' : 'light'} spotlightColor={dark ? 'rgba(192, 203, 169, 0.28)' : 'rgba(95, 122, 28, 0.22)'} className={`pricing-card${pkg.highlighted ? ' is-featured' : ''}`}>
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
                  <Button label={pkg.cta} variant={pkg.highlighted ? 'primary' : 'secondary'} href="/#contact" onClick={(e) => {
                    choose(pkg)
                    // the package "lands" in the header's Free mockup pill
                    flyChip(e?.currentTarget, `${pkg.name} package`, document.querySelector('.site-header__actions a[href="/#contact"]'))
                  }} />
                </VStack>
              </VStack>
            </SpotlightCard>
          ))}
        </Grid>
        <Text type="supporting" color="secondary">
          {pricing.paymentNote} Every project starts with a free homepage mockup. Questions? {site.email}
        </Text>
      </VStack>
    </PageSection>
  )
}
