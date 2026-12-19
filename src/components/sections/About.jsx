import { Grid } from '@astryxdesign/core/Grid'
import { Text } from '@astryxdesign/core/Text'
import { VStack } from '@astryxdesign/core/VStack'
import { whyPoints } from '../../data/process'
import { site } from '../../data/site'
import { SHOW_PLACEHOLDERS } from '../../lib/utils'
import Media from '../ui/Media'
import PageSection from '../ui/PageSection'
import MagicBento from '../reactbits/MagicBento'
import { useColorMode, useMediaQuery } from '../../hooks/useDecor'

/** About + why: a short introduction, an optional portrait, and six commitments in a bento grid. */
const SPANS = [2, 1, 1, 1, 1, 2]

export default function About() {
  const a = site.about
  const dark = useColorMode() === 'dark'
  const narrow = useMediaQuery('(max-width: 760px)')
  const bento = whyPoints.map((pt, i) => ({
    title: pt.title,
    description: pt.body,
    label: String(i + 1).padStart(2, '0'),
    colSpan: narrow ? 1 : SPANS[i],
  }))
  return (
    <PageSection id="about" eyebrow={a.label} title={a.heading} variant="muted">
      <VStack gap={8}>
      <Grid columns={{ minWidth: 300, max: 2 }} gap={8}>
        <VStack gap={4}>
          {a.intro.map((p, i) => (
            <Text key={i} type={i === 0 ? 'large' : 'body'} color={i === 0 ? 'primary' : 'secondary'}>
              {p}
            </Text>
          ))}
          {a.portrait ? (
            <Media image={{ ...a.portrait, alt: `${site.name}, web developer` }} ratio={4 / 5} />
          ) : (
            SHOW_PLACEHOLDERS && (
              <Text type="supporting" color="accent">
                [ADD PORTRAIT] /public/balli.webp — a real photo builds trust
              </Text>
            )
          )}
        </VStack>
      </Grid>
      {/* React Bits MagicBento: six commitments as a bento grid with a glow that follows the cursor */}
      <MagicBento
        items={bento}
        columns={narrow ? 1 : 4}
        rowHeight={narrow ? 150 : 170}
        gap={12}
        radius={20}
        theme={dark ? 'dark' : 'light'}
        glowColor={dark ? '192, 203, 169' : '95, 122, 28'}
        textAutoHide={false}
        enableBorderGlow
        enableSpotlight
        spotlightRadius={260}
        enableStars={false}
        enableTilt={false}
        clickEffect
        className="about-bento"
        style={dark
          ? { '--mb-surface': 'linear-gradient(180deg, #23271b 0%, #1a1d14 100%)', '--mb-ink': '#e3ebc8', '--mb-muted': 'rgba(227, 235, 200, 0.68)', '--mb-faint': 'rgba(227, 235, 200, 0.4)' }
          : { '--mb-surface': 'linear-gradient(180deg, #ffffff 0%, #fafaf2 100%)', '--mb-ink': '#2c3a10', '--mb-muted': 'rgba(44, 58, 16, 0.72)', '--mb-faint': 'rgba(44, 58, 16, 0.45)' }}
      />
      </VStack>
    </PageSection>
  )
}
