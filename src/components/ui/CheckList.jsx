import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'

/**
 * A wrapping list of short points. Astryx `Item` truncates its label to one
 * line, which cut off longer feature names, so points are set as Text here.
 * `numbered` swaps the check icon for 1, 2, 3…
 */
export default function CheckList({ items, title, numbered = false }) {
  return (
    <VStack gap={3}>
      {title && <Text type="label">{title}</Text>}
      <VStack as={numbered ? 'ol' : 'ul'} gap={3} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {items.map((x, i) => (
          <HStack as="li" key={x} gap={3} vAlign="start">
            {numbered ? (
              <Text type="label" color="accent" style={{ minWidth: '1.25rem' }}>
                {i + 1}.
              </Text>
            ) : (
              <Icon icon="check" size="sm" color="accent" style={{ marginTop: '0.2em', flexShrink: 0 }} />
            )}
            <Text>{x}</Text>
          </HStack>
        ))}
      </VStack>
    </VStack>
  )
}
