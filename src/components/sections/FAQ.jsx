import { faq } from '../../data/faq'
import { site } from '../../data/site'
import Accordion from '../ui/Accordion'
import Mask from '../ui/Mask'

export default function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-x grid grid-cols-1 gap-x-[var(--gutter)] gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="meta mb-6">Questions</p>
            <Mask id="faq-title" className="t-h2" lines={[[{ text: 'Good ' }, { text: 'questions,', italic: true }], [{ text: 'straight answers.' }]]} />
            <p className="mt-8 max-w-xs text-ink-2">
              Something else on your mind? Write to me:
              <br />
              <a href={`mailto:${site.email}`} className="link mt-1 inline-block py-1 text-ink">
                {site.email}
              </a>
            </p>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion items={faq} />
        </div>
      </div>
    </section>
  )
}
