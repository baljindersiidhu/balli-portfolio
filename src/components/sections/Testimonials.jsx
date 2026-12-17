import { testimonials } from '../../data/testimonials'
import Mask from '../ui/Mask'

/** Hidden until a real testimonial exists in src/data/testimonials.js. No ratings, no invented names. */
export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section border-t border-ink">
      <div className="container-x">
        <p className="meta mb-6">In their words</p>
        <Mask id="testimonials-title" className="t-h2" lines={['What clients say.']} />
        <ul className="mt-16 grid gap-16 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure>
                <blockquote className="serif text-[clamp(1.6rem,1.1rem+1.5vw,2.5rem)] leading-[1.15]">“{t.quote}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-3">
                  <span className="font-medium">{t.name}</span>
                  <span className="meta ml-3">{[t.role, t.company, t.location].filter(Boolean).join(' · ')}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
