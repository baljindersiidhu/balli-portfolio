import GlareHover from '../reactbits/GlareHover'
import { Badge } from '@astryxdesign/core/Badge'
import { ClickableCard } from '@astryxdesign/core/ClickableCard'
import { Grid } from '@astryxdesign/core/Grid'
import { HStack } from '@astryxdesign/core/HStack'
import { Tab, TabList } from '@astryxdesign/core/TabList'
import { Heading, Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { useState } from 'react'
import { projectCategories, projects } from '../../data/projects'
import { prettyUrl } from '../../lib/utils'
import Media from '../ui/Media'
import PageSection from '../ui/PageSection'

function ProjectCard({ project }) {
  const image = project.coverImage
  return (
    // React Bits GlareHover: a light streak sweeps across the card on hover
    <GlareHover width="100%" height="100%" borderRadius="var(--radius-container)" glareColor="#ffffff" glareOpacity={0.35} glareSize={40} variant="streak" className="work-glare">
    <ClickableCard label={`${project.title} — read the case study`} href={`/work/${project.slug}`} padding={3} elevation="low">
      <VStack gap={3}>
        {image ? (
          <Media image={image} ratio={16 / 10} sizes="(max-width: 768px) 100vw, 400px" />
        ) : (
          <VStack padding={6} gap={1} style={{ aspectRatio: '16 / 10', justifyContent: 'center', background: 'var(--color-background-muted, transparent)', borderRadius: 'var(--radius-container)' }}>
            <Text type="label" color="secondary">
              {project.kind}
            </Text>
            <Heading level={3} type="display-3">
              {project.title}
            </Heading>
          </VStack>
        )}
        <VStack gap={2} paddingInline={1} paddingBlockEnd={1}>
          <HStack gap={2} wrap="wrap" vAlign="center">
            <Badge label={project.category} variant="green" />
            <Badge label={project.kind} />
          </HStack>
          <Heading level={3}>{project.title}</Heading>
          <Text color="secondary">{project.shortDescription}</Text>
          <Text type="supporting" color="secondary">
            {[project.location, project.liveUrl && prettyUrl(project.liveUrl), project.technologies.slice(0, 3).join(' · ')].filter(Boolean).join('  —  ')}
          </Text>
        </VStack>
      </VStack>
    </ClickableCard>
    </GlareHover>
  )
}

/** Astryx "Classic Gallery" template: intro, filter tabs, and a reflowing grid of project cards. */
export default function Work({ id = 'work', eyebrow = 'Selected work', title = 'Real websites for real businesses.' }) {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)
  const count = (c) => (c === 'All' ? projects.length : projects.filter((p) => p.category === c).length)

  return (
    <PageSection
      id={id}
      eyebrow={eyebrow}
      title={title}
      intro="Live client websites and projects I’ve built — each with a short case study: the problem, what I built, and where it stands today."
    >
      <VStack gap={6}>
        <HStack gap={4} hAlign="between" vAlign="center" wrap="wrap">
          <TabList value={filter} onChange={setFilter} label="Filter projects by category">
            {projectCategories.map((c) => (
              <Tab key={c} value={c} label={`${c} (${count(c)})`} />
            ))}
          </TabList>
          <Text type="supporting" color="secondary" aria-live="polite">
            Showing {visible.length} of {projects.length}
          </Text>
        </HStack>
        <Grid columns={{ minWidth: 320, max: 3, repeat: 'fill' }} gap={6}>
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </Grid>
      </VStack>
    </PageSection>
  )
}
