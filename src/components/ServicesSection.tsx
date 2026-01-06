import type { Service } from '../data/sections'
import { SectionHeader } from './SectionHeader'

type ServicesSectionProps = {
  services: Service[]
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const cardShell =
    'rounded-2xl border border-white/15 bg-gradient-to-br from-white/5 to-white/0 p-6 backdrop-blur-xl shadow-card transition hover:-translate-y-0.5 hover:border-white/25'

  return (
    <section className="mt-12 flex flex-col gap-6" aria-labelledby="services-title">
      <SectionHeader
        id="services-title"
        eyebrow="Oferta"
        title="Co robi MyIT Software"
        description="Rozwiązania szyte na miarę: od produktu 0→1 po rozwój istniejących systemów. Czysty kod, optymalizacja kosztów i automatyzacja procesów."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <article key={service.title} className={cardShell} data-reveal data-reveal-delay={`${index + 1}`}>
            <div className="flex items-center justify-between gap-3">
              <div className="text-lg font-semibold text-slate-50">{service.title}</div>
            </div>
            <p className="mt-2 text-slate-400">{service.description}</p>
            <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
              {service.items.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm text-slate-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
