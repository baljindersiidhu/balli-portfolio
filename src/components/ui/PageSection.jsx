import { Section } from '@astryxdesign/core/Section'
import { Text, Heading } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'

/**
 * One page region: an anchorable <section> holding an Astryx Section capped at
 * 1200px, with an optional eyebrow, heading and intro.
 */
export default function PageSection({ id, eyebrow, title, intro, variant = 'transparent', align = 'start', children }) {
  const headingId = id ? `${id}-title` : undefined
  return (
    <VStack as="section" id={id} aria-labelledby={title ? headingId : undefined} style={{ scrollMarginTop: 80 }}>
      <Section variant={variant} paddingBlock={10} paddingInline={6}>
        <VStack gap={8} maxWidth={1200} width="100%" style={{ marginInline: 'auto' }}>
          {title && (
            <VStack gap={4} hAlign={align === 'center' ? 'center' : 'start'} maxWidth={720} style={align === 'center' ? { marginInline: 'auto', textAlign: 'center' } : undefined}>
              {eyebrow && (
                <Text type="label" color="accent">
                  {eyebrow}
                </Text>
              )}
              <Heading level={2} type="display-2" id={headingId}>
                {title}
              </Heading>
              {intro && (
                <Text type="large" color="secondary" weight="normal">
                  {intro}
                </Text>
              )}
            </VStack>
          )}
          {children}
        </VStack>
      </Section>
    </VStack>
  )
}
