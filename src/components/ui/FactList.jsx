import { Divider } from '@astryxdesign/core/Divider'
import { HStack } from '@astryxdesign/core/HStack'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'

/**
 * Label / value rows with dividers, as a plain <ul>. (Astryx List + Item gave
 * the <ul> non-<li> children when an item held a link, which axe flags.)
 */
export default function FactList({ title, rows }) {
  return (
    <VStack gap={2}>
      {title && <Text type="label">{title}</Text>}
      <VStack as="ul" gap={0} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {rows.map(([k, v], i) => (
          <VStack as="li" key={i} gap={0}>
            {i > 0 && <Divider />}
            <HStack gap={4} hAlign="between" vAlign="center" wrap="wrap" paddingBlock={3}>
              {typeof k === 'string' ? <Text>{k}</Text> : k}
              {typeof v === 'string' ? (
                <Text type="supporting" color="secondary">
                  {v}
                </Text>
              ) : (
                v
              )}
            </HStack>
          </VStack>
        ))}
      </VStack>
    </VStack>
  )
}
