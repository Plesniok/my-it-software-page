import type { Step } from '../data/sections'
import { SectionHeader } from './SectionHeader'

type ProcessSectionProps = {
  steps: Step[]
}

export function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <section className="section" aria-labelledby="process-title">
      <SectionHeader
        id="process-title"
        eyebrow="Sposób pracy"
        title="Przejrzysty proces"
        description="Klarowne etapy, krótkie pętle feedbacku i transparentność na każdym kroku. Ty kontrolujesz tempo i priorytety."
      />
      <div className="grid grid--steps">
        {steps.map((step, index) => (
          <article
            key={step.title}
            className="glass card step-card"
            data-reveal
            data-reveal-delay={`${index + 1}`}
          >
            <div className="step-card__dot" aria-hidden="true" />
            <div>
              <div className="card__title">{step.title}</div>
              <p>{step.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
