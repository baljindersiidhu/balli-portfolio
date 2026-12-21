import { Button } from '@astryxdesign/core/Button'
import { Collapsible, CollapsibleGroup } from '@astryxdesign/core/Collapsible'
import { Grid } from '@astryxdesign/core/Grid'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { services } from '../../data/services'
import CheckList from '../ui/CheckList'
import BgVideo from '../ui/BgVideo'
import PageSection from '../ui/PageSection'

/** Services as a divided accordion (Astryx CollapsibleGroup); several can be open to compare. */
export default function Services() {
  return (
    <PageSection
      id="services"
      eyebrow="Services"
      title="What I can build for you."
      intro="Four ways to work together. Not sure which you need? The free homepage mockup is the easiest place to start."
      backdrop={<BgVideo src="/media/meadow.mp4" poster="/media/meadow-poster.webp" variant="meadow" />}
    >
      <CollapsibleGroup type="multiple" hasDividers defaultValue={[services[0].id]}>
        {services.map((s) => (
          <Collapsible
            key={s.id}
            value={s.id}
            trigger={
              <Text type="large" weight="semibold">
                {s.id} · {s.title}
              </Text>
            }
          >
            <Grid columns={{ minWidth: 280, max: 2 }} gap={6}>
              <VStack gap={3} hAlign="start">
                <Text color="secondary">{s.summary}</Text>
                <Text>
                  <Text weight="semibold">Ideal for: </Text>
                  <Text color="secondary">{s.idealFor}</Text>
                </Text>
                <Button label={s.cta.label} variant="secondary" href={`/${s.cta.href}`} />
              </VStack>
              <CheckList title="Included" items={s.includes} />
            </Grid>
          </Collapsible>
        ))}
      </CollapsibleGroup>
    </PageSection>
  )
}
