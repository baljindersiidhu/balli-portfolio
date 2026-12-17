import { Step, Stepper } from '@astryxdesign/core/Stepper'
import { processSteps } from '../../data/process'
import PageSection from '../ui/PageSection'

/** The four steps as an Astryx Stepper — the first step (the free mockup) is where every project starts. */
export default function Process() {
  return (
    <PageSection
      id="process"
      eyebrow="Process"
      title="From free mockup to live website."
      intro="A simple, predictable process. You see the direction before paying anything, and you always know what happens next."
    >
      <Stepper activeStep={0} label="How a project runs" horizontalOptions={{ minimumStepWidth: 200, collapsedVariant: 'withLabel' }} density="spacious">
        {processSteps.map((s, i) => (
          <Step key={s.step} step={i} label={`${s.title}`} description={`${s.note} — ${s.body}`} indicator="number" />
        ))}
      </Stepper>
    </PageSection>
  )
}
