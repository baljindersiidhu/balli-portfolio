import { Link } from 'react-router-dom'
import Seo from '../components/layout/Seo'
import Button from '../components/ui/Button'
import Mask from '../components/ui/Mask'
import { projects } from '../data/projects'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[88svh] flex-col justify-center pt-32 pb-20">
      <Seo title="Page not found | Balli, Web Developer" description="This page doesn’t exist." path="/404" noindex />
      <p className="meta">Error 404</p>
      <Mask
        as="h1"
        trigger="load"
        className="t-hero mt-6 max-w-5xl"
        lines={[[{ text: 'This page has ' }, { text: 'moved', italic: true }], [{ text: '— or never existed.' }]]}
      />
      <p className="lede mt-10 max-w-xl">The link may be old or mistyped. Here’s where you can go instead:</p>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
        <Button href="/">Back to the homepage</Button>
        <Button href="#contact" variant="text">
          Get a free homepage mockup
        </Button>
      </div>
      <ul className="mt-16 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-4">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link to={`/work/${p.slug}`} className="link-quiet inline-block py-1 text-ink-2 hover:text-ink">
              {p.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
