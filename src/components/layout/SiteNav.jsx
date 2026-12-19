import { Button } from '@astryxdesign/core/Button'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { CodeXml, Moon, Sun } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { contactNav, navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import PillNav from '../reactbits/PillNav'
import AppLink from './AppLink'

const SECTION_IDS = [...navigation.map((n) => n.id), contactNav.id]
const ITEMS = navigation.map((n) => ({ label: n.label, href: `/#${n.id}` }))

/**
 * Site header: React Bits PillNav (logo bubble + section links with a sliding
 * dot for the section in view) beside the theme switch and the primary CTA.
 * On narrow screens PillNav folds its links into its own menu button.
 */
export default function SiteNav({ mode, onToggleMode }) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(SECTION_IDS, isHome)
  const next = mode === 'dark' ? 'light' : 'dark'
  const dark = mode === 'dark'

  return (
    <div className="site-header">
      <HStack gap={3} hAlign="between" vAlign="center" width="100%">
        <div className="site-header__nav">
          <PillNav
            logo={<CodeXml strokeWidth={2.25} />}
            logoAlt={`${site.brand} — home`}
            logoHref="/"
            items={ITEMS}
            /* controlled: '' marks nothing as current off the home page */
            activeHref={isHome && active && active !== contactNav.id ? `/#${active}` : ''}
            linkComponent={AppLink}
            theme={dark ? 'dark' : 'light'}
            layout="split"
            itemStyle="plain"
            hoverEffect="fill"
            indicator="dot"
            surface="glass"
            size="md"
            highlightColor={dark ? '#c0cba9' : '#3e481d'}
            barColor={dark ? 'rgba(26, 29, 20, 0.72)' : 'rgba(250, 250, 240, 0.78)'}
            textColor={dark ? '#e3ebc8' : '#2c3a10'}
            collapse="auto"
            ariaLabel="Main"
          />
        </div>
        <HStack gap={2} vAlign="center" className="site-header__actions">
          <Button
            label={`Switch to ${next} theme`}
            isIconOnly
            variant="ghost"
            icon={<Icon icon={dark ? Sun : Moon} />}
            onClick={onToggleMode}
          />
          <Button label="Free mockup" variant="primary" href="/#contact" />
        </HStack>
      </HStack>
    </div>
  )
}
