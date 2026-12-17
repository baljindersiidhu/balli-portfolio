import { Grid } from '@astryxdesign/core/Grid'
import { Section } from '@astryxdesign/core/Section'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { Link } from '@astryxdesign/core/Link'
import { projects } from '../../data/projects'
import { site } from '../../data/site'
import { prettyUrl } from '../../lib/utils'
import FactList from '../ui/FactList'

const liveClientSites = projects.filter((p) => p.kind === 'Client project' && p.status === 'live' && p.liveUrl)

/** Short statement plus proof: the markets, and the real client sites as links. */
export default function Trust() {
  return (
    <VStack as="section" aria-labelledby="trust-title">
      <Section variant="muted" dividers={['top', 'bottom']} paddingBlock={8} paddingInline={6}>
        <Grid columns={{ minWidth: 300, max: 3 }} gap={8} align="center" maxWidth={1200} style={{ marginInline: 'auto' }}>
          <VStack gap={2}>
            <Heading level={2} id="trust-title">
              {site.trust.headline}
            </Heading>
            <Text color="secondary">{site.trust.body}</Text>
          </VStack>
          <FactList title="Where I work" rows={site.markets.map((m) => [m.name, m.note])} />
          <FactList
            title="Live client websites"
            rows={liveClientSites.map((p) => [
              <Link key={p.slug} href={p.liveUrl} isExternalLink>
                {prettyUrl(p.liveUrl)}
              </Link>,
              p.location,
            ])}
          />
        </Grid>
      </Section>
    </VStack>
  )
}
