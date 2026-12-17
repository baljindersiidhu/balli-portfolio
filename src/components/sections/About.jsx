import { Divider } from '@astryxdesign/core/Divider'
import { Grid } from '@astryxdesign/core/Grid'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { whyPoints } from '../../data/process'
import { site } from '../../data/site'
import { SHOW_PLACEHOLDERS } from '../../lib/utils'
import Media from '../ui/Media'
import PageSection from '../ui/PageSection'

/** About + why: a short introduction, an optional portrait, and six commitments under dividers. */
export default function About() {
  const a = site.about
  return (
    <PageSection id="about" eyebrow={a.label} title={a.heading} variant="muted">
      <Grid columns={{ minWidth: 300, max: 2 }} gap={8}>
        <VStack gap={4}>
          {a.intro.map((p, i) => (
            <Text key={i} type={i === 0 ? 'large' : 'body'} color={i === 0 ? 'primary' : 'secondary'}>
              {p}
            </Text>
          ))}
          {a.portrait ? (
            <Media image={{ ...a.portrait, alt: `${site.name}, web developer` }} ratio={4 / 5} />
          ) : (
            SHOW_PLACEHOLDERS && (
              <Text type="supporting" color="accent">
                [ADD PORTRAIT] /public/balli.webp — a real photo builds trust
              </Text>
            )
          )}
        </VStack>
        <Grid columns={{ minWidth: 220, max: 2 }} gap={6}>
          {whyPoints.map((pt, i) => (
            <VStack key={pt.title} gap={2}>
              <Divider />
              <Text type="label" color="accent">
                {String(i + 1).padStart(2, '0')}
              </Text>
              <Heading level={3}>{pt.title}</Heading>
              <Text color="secondary">{pt.body}</Text>
            </VStack>
          ))}
        </Grid>
      </Grid>
    </PageSection>
  )
}
