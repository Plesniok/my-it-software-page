import type { Step } from '../data/sections'
import { SectionHeader } from './SectionHeader'

type ProcessSectionProps = {
  steps: Step[]
}

export function ProcessSection({ steps }: ProcessSectionProps) {
  const cardShell =
    'grid grid-cols-[auto_1fr] items-start gap-3 rounded-2xl border border-white/15 bg-gradient-to-br from-white/5 to-white/0 p-6 backdrop-blur-xl shadow-card transition hover:-translate-y-0.5 hover:border-white/25'

  return (
    <section className="mt-12 flex flex-col gap-6" aria-labelledby="process-title">
      <SectionHeader
        id="process-title"
        eyebrow="Sposób pracy"
        title="Przejrzysty proces"
        description="Klarowne etapy, krótkie pętle feedbacku i transparentność na każdym kroku. Ty kontrolujesz tempo i priorytety."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {steps.map((step, index) => (
          <article key={step.title} className={cardShell} data-reveal data-reveal-delay={`${index + 1}`}>
            <div
              className="mt-1 h-3 w-3 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.45)_70%)] shadow-[0_0_12px_rgba(255,255,255,0.7)]"
              aria-hidden="true"
            />
            <div>
              <div className="text-lg font-semibold text-slate-50">{step.title}</div>
              <p className="text-slate-400">{step.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
