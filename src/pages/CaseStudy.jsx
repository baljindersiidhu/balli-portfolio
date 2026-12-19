import { Icon } from '@astryxdesign/core/Icon'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { ClickableCard } from '@astryxdesign/core/ClickableCard'
import { Divider } from '@astryxdesign/core/Divider'
import { Grid, GridSpan } from '@astryxdesign/core/Grid'
import { HStack } from '@astryxdesign/core/HStack'
import { Link } from '@astryxdesign/core/Link'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/layout/Seo'
import MockupOffer from '../components/sections/MockupOffer'
import CheckList from '../components/ui/CheckList'
import FactList from '../components/ui/FactList'
import Media from '../components/ui/Media'
import TiltedCard from '../components/reactbits/TiltedCard'
import { getProject, projects } from '../data/projects'
import { site } from '../data/site'
import { prettyUrl, SHOW_PLACEHOLDERS } from '../lib/utils'
import { useParams } from 'react-router-dom'
import NotFound from './NotFound'

const has = (v) => v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0)
const STATUS = { live: 'Live', completed: 'Completed', 'in-progress': 'In progress', archived: 'Archived' }

/** Visible developer note for missing content; hidden in production builds. */
const Missing = ({ label }) =>
  SHOW_PLACEHOLDERS ? (
    <Text color="accent" weight="semibold">
      [ADD {label}]
    </Text>
  ) : null

function Chapter({ n, title, value, missing, children }) {
  if (!has(value) && !SHOW_PLACEHOLDERS) return null
  return (
    <VStack as="section" gap={4} aria-labelledby={`ch-${n}`}>
      <Divider />
      <HStack gap={3} vAlign="baseline">
        <Text type="label" color="accent">
          {String(n).padStart(2, '0')}
        </Text>
        <Heading level={2} type="display-3" id={`ch-${n}`}>
          {title}
        </Heading>
      </HStack>
      {has(value) ? children(value) : <Missing label={missing} />}
    </VStack>
  )
}

const Prose = (v) => <Text type="large">{v}</Text>
const Checks = (v) => <CheckList items={v} />

export default function CaseStudy() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const i = projects.indexOf(project)
  const next = projects[(i + 1) % projects.length]
  const description = project.shortDescription

  const meta = [
    ['Type', project.kind],
    ['Sector', project.category],
    ['Location', project.location],
    ['Year', project.year, 'YEAR'],
    ['Status', STATUS[project.status]],
    ['Website', project.liveUrl ? <Link href={project.liveUrl} isExternalLink>{prettyUrl(project.liveUrl)}</Link> : null, 'LIVE LINK'],
  ].filter(([, v, ph]) => has(v) || (SHOW_PLACEHOLDERS && ph))

  const chapters = [
    ['background', 'Background', Prose, 'PROJECT BACKGROUND'],
    ['problem', 'The problem', Prose, 'ACTUAL CLIENT PROBLEM'],
    ['goals', 'Goals', Checks, 'PROJECT GOALS'],
    ['solution', 'Solution', Prose, 'WHAT YOU BUILT'],
    ['designDecisions', 'Design decisions', Prose, 'DESIGN DECISIONS'],
    ['implementation', 'Technical implementation', Checks, 'IMPLEMENTATION DETAILS'],
    ['features', 'Key features', Checks, 'KEY FEATURES'],
    ['result', 'Result', Prose, 'RESULT'],
  ].filter(([k]) => has(project[k]) || SHOW_PLACEHOLDERS)

  return (
    <VStack as="article">
      <Seo
        title={`${project.title} — Case study | ${site.brand}, Web Developer`}
        description={description}
        path={`/work/${project.slug}`}
        image={project.coverImage?.src ?? '/og.png'}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description,
          url: `${site.url}/work/${project.slug}`,
          ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
          keywords: project.technologies.join(', '),
          creator: { '@type': 'Person', name: site.name, alternateName: site.brand, url: site.url },
        }}
      />

      <VStack paddingBlock={10} paddingInline={6}>
        <VStack gap={8} maxWidth={1200} width="100%" style={{ marginInline: 'auto' }}>
          {/* Header */}
          <VStack gap={5} hAlign="start">
            <HStack gap={2} vAlign="center">
              <Icon icon="chevronLeft" size="sm" />
              <Link href="/#work">All work</Link>
              <Text type="supporting" color="secondary">
                · Case study {i + 1} of {projects.length}
              </Text>
            </HStack>
            <HStack gap={2} wrap="wrap">
              <Badge label={project.category} variant="green" />
              <Badge label={project.kind} />
            </HStack>
            <Heading level={1} type="display-1">
              {project.title}
            </Heading>
            <VStack maxWidth={720}>
              <Text type="large" color="secondary" weight="normal">
                {description}
              </Text>
            </VStack>
            <HStack gap={3} wrap="wrap">
              {project.liveUrl ? <Button label="Visit the live site" variant="primary" href={project.liveUrl} /> : <Missing label="LIVE LINK" />}
              {project.githubUrl && <Button label="View the code" href={project.githubUrl} />}
              <Button label="Get a free mockup for your business" variant="ghost" href="/#contact" />
            </HStack>
          </VStack>

          {/* Real screenshots: desktop + phone */}
          {project.coverImage ? (
            <Grid columns={{ minWidth: 0, max: 4 }} gap={6} align="end">
              <GridSpan columns={project.mobileImage ? 3 : 4}>
                {/* React Bits TiltedCard: the screenshot tilts toward the cursor with a soft glare */}
                <div className="case-tilt" style={{ aspectRatio: `${project.coverImage.width} / ${project.coverImage.height}` }}>
                  <TiltedCard
                    imageSrc={project.coverImage.src}
                    altText={project.coverImage.alt}
                    captionText=""
                    showTooltip={false}
                    containerHeight="100%"
                    containerWidth="100%"
                    imageHeight="100%"
                    imageWidth="100%"
                    rotateAmplitude={6}
                    scaleOnHover={1.02}
                    flipOnClick={false}
                    radius={14}
                    glare={0.35}
                    shadow={0.4}
                    gyroscope={false}
                  />
                </div>
              </GridSpan>
              {project.mobileImage && (
                <GridSpan columns={1}>
                  <Media image={project.mobileImage} eager />
                </GridSpan>
              )}
            </Grid>
          ) : (
            <Missing label={`SCREENSHOTS /public/projects/${project.slug}/cover.webp`} />
          )}

          {/* Two columns: chapters + sticky facts rail (Astryx course-detail layout) */}
          <Grid columns={{ minWidth: 0, max: 3 }} gap={10}>
            <GridSpan columns={2}>
              <VStack gap={10}>
                {chapters.map(([k, title, render, ph], idx) => (
                  <Chapter key={k} n={idx + 1} title={title} value={project[k]} missing={ph}>
                    {(v) => (
                      <VStack gap={4}>
                        {render(v)}
                        {k === 'implementation' && (
                          <Text type="supporting" color="secondary">
                            Built with {project.technologies.join(' · ')}
                          </Text>
                        )}
                        {k === 'result' &&
                          (project.verifiedOutcome ? (
                            <Card variant="green" padding={5}>
                              <Text>{project.verifiedOutcome}</Text>
                            </Card>
                          ) : (
                            <Missing label="VERIFIED OUTCOME — only numbers the client confirmed" />
                          ))}
                      </VStack>
                    )}
                  </Chapter>
                ))}
              </VStack>
            </GridSpan>
            <VStack gap={4} style={{ position: 'sticky', top: 96, alignSelf: 'start' }}>
              <Card padding={6}>
                <FactList title="Project facts" rows={meta.map(([k, v, ph]) => [k, has(v) ? (typeof v === 'string' ? <Text weight="semibold">{v}</Text> : v) : <Missing label={ph} />])} />
              </Card>
              <Card padding={6}>
                <VStack gap={2}>
                  <Text type="label">Tech stack</Text>
                  <HStack gap={2} wrap="wrap">
                    {project.technologies.map((t) => (
                      <Badge key={t} label={t} />
                    ))}
                  </HStack>
                </VStack>
              </Card>
            </VStack>
          </Grid>

          {/* Gallery */}
          {has(project.screenshots) ? (
            <VStack as="section" gap={6} aria-labelledby="gallery-title">
              <Divider />
              <Heading level={2} type="display-3" id="gallery-title">
                From the live site
              </Heading>
              <Grid columns={{ minWidth: 300, max: 2 }} gap={6}>
                {project.screenshots.map((s) => (
                  <VStack as="figure" key={s.src} gap={2}>
                    <Media image={s} />
                    <Text as="figcaption" type="supporting" color="secondary">
                      {s.caption ?? s.alt}
                    </Text>
                  </VStack>
                ))}
              </Grid>
            </VStack>
          ) : (
            <Missing label={`GALLERY SCREENSHOTS /public/projects/${project.slug}/`} />
          )}

          {next && next !== project && (
            <VStack as="nav" aria-label="Next case study">
              <ClickableCard label={`Next case study: ${next.title}`} href={`/work/${next.slug}`} padding={6} elevation="low">
                <HStack hAlign="between" vAlign="center" gap={4}>
                  <VStack gap={1}>
                    <Text type="label" color="secondary">
                      Next case study
                    </Text>
                    <Text type="display-2">{next.title}</Text>
                  </VStack>
                  <Icon icon={ArrowRight} size="lg" color="accent" />
                </HStack>
              </ClickableCard>
            </VStack>
          )}
        </VStack>
      </VStack>
      <MockupOffer />
    </VStack>
  )
}
