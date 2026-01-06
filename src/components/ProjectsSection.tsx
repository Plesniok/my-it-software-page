import type { Project } from '../data/sections'
import { SectionHeader } from './SectionHeader'

type ProjectsSectionProps = {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const cardShell =
    'grid grid-cols-[auto_1fr] items-start gap-3 rounded-2xl border border-white/15 bg-gradient-to-br from-white/5 to-white/0 p-6 backdrop-blur-xl shadow-card transition hover:-translate-y-0.5 hover:border-white/25'

  return (
    <section className="mt-12 flex flex-col gap-6" aria-labelledby="projects-title">
      <SectionHeader
        id="projects-title"
        eyebrow="Doświadczenia"
        title="Przykładowe realizacje"
        description="Pracuję dla sektorów ochrony, logistyki, turytyki etc. — adaptacja do wszelakich potrzeb biznesowych."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <article key={project.title} className={cardShell} data-reveal data-reveal-delay={`${index + 1}`}>
            <div className="rounded-xl border border-white/16 bg-white/10 px-3 py-2 font-semibold text-slate-50">
              {project.label}
            </div>
            <div>
              <div className="mb-1 text-lg font-semibold text-slate-50">{project.title}</div>
              <p className="text-slate-400">{project.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
