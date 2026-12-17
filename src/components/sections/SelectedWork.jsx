import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { projectCategories, projects } from '../../data/projects'
import { EASE } from '../../lib/animations'
import ProjectFeature from '../ui/ProjectFeature'
import ProjectFilter from '../ui/ProjectFilter'
import Mask from '../ui/Mask'

const LAYOUTS = ['wide', 'right']

export default function SelectedWork() {
  const [filter, setFilter] = useState('All')
  const counts = useMemo(
    () => Object.fromEntries(projectCategories.map((c) => [c, c === 'All' ? projects.length : projects.filter((p) => p.category === c).length])),
    [],
  )
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-x">
        <header className="grid grid-cols-12 items-end gap-x-[var(--gutter)] gap-y-8 border-b border-ink pb-8">
          <div className="col-span-12 lg:col-span-8">
            <p className="meta mb-6">Selected work — client &amp; personal projects</p>
            <Mask
              id="work-title"
              className="t-display"
              lines={[[{ text: 'Real websites,' }], [{ text: 'for real ' }, { text: 'businesses.', italic: true }]]}
            />
          </div>
          <div className="col-span-12 lg:col-span-4 lg:justify-self-end">
            <ProjectFilter categories={projectCategories} counts={counts} active={filter} onChange={setFilter} />
          </div>
        </header>
        <p className="meta mt-3 text-right" aria-live="polite">
          Showing {visible.length} of {projects.length}
        </p>

        <motion.ul layout role="list" className="mt-16 grid gap-28 md:mt-24 md:gap-44">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <ProjectFeature project={p} index={projects.indexOf(p)} layout={LAYOUTS[i % LAYOUTS.length]} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
