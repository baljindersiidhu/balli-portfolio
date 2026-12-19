import DotGrid from '../reactbits/DotGrid'
import { useColorMode } from '../../hooks/useDecor'
import { Grid } from '@astryxdesign/core/Grid'
import { Link } from '@astryxdesign/core/Link'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { site } from '../../data/site'
import { SHOW_PLACEHOLDERS } from '../../lib/utils'
import CheckList from '../ui/CheckList'
import ContactForm from '../ui/ContactForm'

const steps = ['You send your details', 'I design a homepage concept', 'You decide — no obligation']

/** Astryx "Two-column Form" template: heading and reassurance on one side, the form card on the other. */
export default function Contact() {
  const dark = useColorMode() === 'dark'
  const c = site.contact
  return (
    <VStack as="section" id="contact" aria-labelledby="contact-title" paddingBlock={10} paddingInline={6} style={{ scrollMarginTop: 80, position: 'relative', overflow: 'hidden', isolation: 'isolate' }}>
      {/* React Bits DotGrid: dots lean toward the cursor; a click sends a shock wave */}
      <div className="contact-dots" aria-hidden="true">
        <DotGrid dotSize={4} gap={22} baseColor={dark ? '#2a3020' : '#dfe3c8'} activeColor={dark ? '#c0cba9' : '#5f7a1c'} proximity={130} shockRadius={260} shockStrength={4} fade={0.5} opacity={0.9} dpr={1.5} />
      </div>
      <Grid columns={{ minWidth: 320, max: 2 }} gap={10} maxWidth={1200} style={{ marginInline: 'auto', width: '100%' }}>
        <VStack gap={6}>
          <VStack gap={3}>
            <Text type="label" color="accent">
              {c.eyebrow}
            </Text>
            <Heading level={2} type="display-1" id="contact-title">
              {c.headline}
            </Heading>
            <Text type="large" color="secondary" weight="normal">
              {c.body}
            </Text>
            {c.responseNote ? (
              <Text type="supporting">{c.responseNote}</Text>
            ) : (
              SHOW_PLACEHOLDERS && (
                <Text type="supporting" color="accent">
                  [ADD RESPONSE TIME (optional)]
                </Text>
              )
            )}
          </VStack>
          <CheckList title="How the free mockup works" items={steps} numbered />
          <VStack gap={1}>
            <Text type="label">Prefer email?</Text>
            <Link href={`mailto:${site.email}?subject=${encodeURIComponent('Free homepage mockup')}`} type="large">
              {site.email}
            </Link>
          </VStack>
        </VStack>
        <ContactForm />
      </Grid>
    </VStack>
  )
}
