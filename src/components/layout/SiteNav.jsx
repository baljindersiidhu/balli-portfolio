import { Icon } from '@astryxdesign/core/Icon'
import { Button } from '@astryxdesign/core/Button'
import { NavIcon } from '@astryxdesign/core/NavIcon'
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav'
import { HStack } from '@astryxdesign/core/HStack'
import { CodeXml, Moon, Sun } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { contactNav, navigation } from '../../data/navigation'
import { site } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'

const SECTION_IDS = [...navigation.map((n) => n.id), contactNav.id]

function Monogram() {
  return <NavIcon icon={<Icon icon={CodeXml} size="sm" />} />
}

/** Astryx TopNav: brand, section links with the active one selected, theme switch and the primary CTA. */
export default function SiteNav({ mode, onToggleMode }) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(SECTION_IDS, isHome)
  const next = mode === 'dark' ? 'light' : 'dark'

  return (
    <TopNav
      label="Main"
      heading={<TopNavHeading heading={site.brand} logo={<Monogram />} headingHref="/" />}
      startContent={
        <>
          {navigation.map((item) => (
            <TopNavItem key={item.id} label={item.label} href={`/#${item.id}`} isSelected={isHome && active === item.id} />
          ))}
        </>
      }
      endContent={
        <HStack gap={2} vAlign="center">
          <Button
            label={`Switch to ${next} theme`}
            isIconOnly
            variant="ghost"
            icon={<Icon icon={mode === 'dark' ? Sun : Moon} />}
            onClick={onToggleMode}
          />
          <Button label="Free mockup" variant="primary" href="/#contact" />
        </HStack>
      }
    />
  )
}
