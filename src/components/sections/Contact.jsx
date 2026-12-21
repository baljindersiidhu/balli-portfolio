import BgVideo from '../ui/BgVideo'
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
  const c = site.contact
  return (
    <VStack as="section" id="contact" aria-labelledby="contact-title" paddingBlock={10} paddingInline={6} style={{ scrollMarginTop: 80, position: 'relative', overflow: 'hidden', isolation: 'isolate' }}>
      {/* Looping sky video: skyscrapers rising through the clouds */}
      <BgVideo src="/media/clouds.mp4" poster="/media/clouds-poster.webp" variant="sky" />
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
