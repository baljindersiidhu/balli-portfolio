import { Collapsible, CollapsibleGroup } from '@astryxdesign/core/Collapsible'
import { Text } from '@astryxdesign/core/Text'
import { faq } from '../../data/faq'
import { parsePlaceholders } from '../../lib/utils'
import PageSection from '../ui/PageSection'

function Answer({ text }) {
  return parsePlaceholders(text).map((part, i) =>
    part.type === 'placeholder' ? (
      <Text key={i} color="accent" weight="semibold">
        {' '}[CONFIRM: {part.value}]
      </Text>
    ) : (
      <Text key={i} color="secondary">
        {part.value}
      </Text>
    ),
  )
}

/** Astryx divided accordion: questions at body-semibold, answers in secondary (the FAQ pattern from its docs). */
export default function FAQ() {
  return (
    <PageSection id="faq" eyebrow="FAQ" title="Questions, answered." align="start">
      <CollapsibleGroup type="multiple" hasDividers defaultValue={['q0']}>
        {faq.map((item, i) => (
          <Collapsible
            key={item.q}
            value={`q${i}`}
            trigger={
              <Text type="body" weight="semibold">
                {item.q}
              </Text>
            }
          >
            <Text>
              <Answer text={item.a} />
            </Text>
          </Collapsible>
        ))}
      </CollapsibleGroup>
    </PageSection>
  )
}
