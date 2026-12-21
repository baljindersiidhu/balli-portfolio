import { Divider } from '@astryxdesign/core/Divider'
import { Grid } from '@astryxdesign/core/Grid'
import { HStack } from '@astryxdesign/core/HStack'
import { Link } from '@astryxdesign/core/Link'
import { Section } from '@astryxdesign/core/Section'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { contactNav, navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { SHOW_PLACEHOLDERS } from '../../lib/utils'
import FooterFloor from './FooterFloor'
import SquashText from '../ui/SquashText'

const YEAR = new Date().getFullYear()

export default function SiteFooter() {
  const socials = [
    { label: 'GitHub', href: site.social.github },
    { label: 'LinkedIn', href: site.social.linkedin },
  ]
  return (
    <VStack as="footer" style={{ position: 'relative', overflow: 'hidden', isolation: 'isolate' }}>
    <FooterFloor />
    <Section variant="transparent" dividers={['top']} paddingBlock={10} paddingInline={6} style={{ paddingBottom: 'clamp(12rem, 22vw, 18rem)' }}>
      <VStack gap={8} maxWidth={1200} width="100%" style={{ marginInline: 'auto' }}>
        <Grid columns={{ minWidth: 220, max: 3 }} gap={8}>
          <VStack gap={2}>
            <Heading level={2} type="display-3">
              <SquashText text={site.brand} />
            </Heading>
            <Text color="secondary">{site.footer.blurb}</Text>
          </VStack>
          <VStack gap={2} as="nav" aria-label="Footer">
            <Text type="label">Explore</Text>
            {[...navigation, contactNav].map((item) => (
              <Link key={item.id} href={`/#${item.id}`} color="secondary">
                {item.label}
              </Link>
            ))}
          </VStack>
          <VStack gap={2}>
            <Text type="label">Contact</Text>
            <Link href={`mailto:${site.email}`}>{site.email}</Link>
            {socials.map((s) =>
              s.href ? (
                <Link key={s.label} href={s.href} isExternalLink color="secondary">
                  {s.label}
                </Link>
              ) : SHOW_PLACEHOLDERS ? (
                <Text key={s.label} type="supporting" color="accent">
                  [ADD {s.label.toUpperCase()} URL]
                </Text>
              ) : null,
            )}
          </VStack>
        </Grid>
        <Divider />
        <HStack gap={4} hAlign="between" wrap="wrap">
          <Text type="supporting" color="secondary">
            © {YEAR} {site.name}
          </Text>
          <Text type="supporting" color="secondary">
            {site.location} · Working with clients in Canada, the USA and Australia
          </Text>
        </HStack>
      </VStack>
    </Section>
    </VStack>
  )
}
