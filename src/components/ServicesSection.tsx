import type { Service } from '../data/sections'
import { SectionHeader } from './SectionHeader'

type ServicesSectionProps = {
  services: Service[]
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section className="section" aria-labelledby="services-title">
      <SectionHeader
        id="services-title"
        eyebrow="Oferta"
        title="Co robi MyIT Software"
        description="Rozwiązania szyte na miarę: od produktu 0→1 po rozwój istniejących systemów. Czysty kod, optymalizacja kosztów i automatyzacja procesów."
      />
      <div className="grid grid--services">
        {services.map((service, index) => (
          <article
            key={service.title}
            className="glass card service-card"
            data-reveal
            data-reveal-delay={`${index + 1}`}
          >
            <div className="service-card__head">
              <div className="card__title">{service.title}</div>
            </div>
            <p>{service.description}</p>
            <ul>
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
