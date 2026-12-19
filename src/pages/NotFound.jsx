import DecryptedText from '../components/reactbits/DecryptedText'
import { Button } from '@astryxdesign/core/Button'
import { Center } from '@astryxdesign/core/Center'
import { HStack } from '@astryxdesign/core/HStack'
import { Link } from '@astryxdesign/core/Link'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import Seo from '../components/layout/Seo'
import { projects } from '../data/projects'

export default function NotFound() {
  return (
    <Center axis="horizontal" paddingBlock={10} paddingInline={6} minHeight="70vh">
      <Seo title="Page not found | Balli, Web Developer" description="This page doesn’t exist." path="/404" noindex />
      <VStack gap={6} maxWidth={720} hAlign="start">
        <Text type="label" color="accent">
          {/* React Bits DecryptedText: the label decodes itself on load */}
          <DecryptedText text="Error 404 — page not found" animateOn="view" sequential speed={40} revealDirection="start" />
        </Text>
        <Heading level={1} type="display-1">
          This page has moved — or never existed.
        </Heading>
        <Text type="large" color="secondary" weight="normal">
          The link may be old or mistyped. Here’s where you can go instead:
        </Text>
        <HStack gap={3} wrap="wrap">
          <Button label="Back to the homepage" variant="primary" href="/" />
          <Button label="Get a free homepage mockup" href="/#contact" />
        </HStack>
        <HStack gap={4} wrap="wrap">
          {projects.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`}>
              {p.title}
            </Link>
          ))}
        </HStack>
      </VStack>
    </Center>
  )
}
