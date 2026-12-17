import { Card } from '@astryxdesign/core/Card'
import { Grid } from '@astryxdesign/core/Grid'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { testimonials } from '../../data/testimonials'
import PageSection from '../ui/PageSection'

/** Hidden until a real testimonial exists. No ratings, no invented names. */
export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <PageSection id="testimonials" eyebrow="Client words" title="What clients say.">
      <Grid columns={{ minWidth: 300, max: 2 }} gap={6}>
        {testimonials.map((t) => (
          <Card key={t.name} padding={6}>
            <VStack gap={3} as="figure">
              <Text type="large" as="p">
                “{t.quote}”
              </Text>
              <Text type="supporting" color="secondary">
                {t.name} · {[t.role, t.company, t.location].filter(Boolean).join(', ')}
              </Text>
            </VStack>
          </Card>
        ))}
      </Grid>
    </PageSection>
  )
}
