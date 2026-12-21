import { VisuallyHidden } from '@astryxdesign/core/VisuallyHidden'
import { Section } from '@astryxdesign/core/Section'
import { Text, Heading } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import AnimatedContent from '../reactbits/AnimatedContent'
import BlurText from '../reactbits/BlurText'
import SplitText from '../reactbits/SplitText'

/**
 * One page region: an anchorable <section> holding an Astryx Section capped at
 * 1200px, with an optional eyebrow, heading and intro.
 */
export default function PageSection({ id, eyebrow, title, intro, variant = 'transparent', align = 'start', backdrop = null, children }) {
  const headingId = id ? `${id}-title` : undefined
  return (
    <VStack
      as="section"
      id={id}
      aria-labelledby={title ? headingId : undefined}
      style={backdrop ? { scrollMarginTop: 80, position: 'relative', overflow: 'hidden', isolation: 'isolate' } : { scrollMarginTop: 80 }}
    >
      {backdrop}
      {/* with a backdrop (e.g. a background video) the section itself stays see-through */}
      <Section variant={backdrop ? 'transparent' : variant} paddingBlock={10} paddingInline={6}>
        <VStack gap={8} maxWidth={1200} width="100%" style={{ marginInline: 'auto' }}>
          {title && (
            <VStack gap={4} hAlign={align === 'center' ? 'center' : 'start'} maxWidth={720} style={align === 'center' ? { marginInline: 'auto', textAlign: 'center' } : undefined}>
              {eyebrow && (
                <Text type="label" color="accent">
                  {eyebrow}
                </Text>
              )}
              <Heading level={2} type="display-2" id={headingId}>
                {/* React Bits SplitText: words rise in from a mask when the section scrolls into view */}
                <VisuallyHidden>{title}</VisuallyHidden>
                <span aria-hidden="true">
                  <SplitText tag="span" text={title} splitType="words" effect="rise" mask delay={60} duration={1} textAlign={align === 'center' ? 'center' : 'left'} rootMargin="-60px" />
                </span>
              </Heading>
              {intro && (
                /* React Bits BlurText: the intro sharpens word by word */
                <BlurText text={intro} animateBy="words" direction="top" delay={40} stepDuration={0.3} className="page-intro" />
              )}
            </VStack>
          )}
          {/* React Bits AnimatedContent: the section body glides up as it enters the viewport */}
          <AnimatedContent distance={48} duration={0.9} ease="power3.out" threshold={0.12}>
            {children}
          </AnimatedContent>
        </VStack>
      </Section>
    </VStack>
  )
}
