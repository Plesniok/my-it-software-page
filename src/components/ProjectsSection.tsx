import type { Project } from '../data/sections'
import { SectionHeader } from './SectionHeader'

type ProjectsSectionProps = {
  projects: Project[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section className="section" aria-labelledby="projects-title">
      <SectionHeader
        id="projects-title"
        eyebrow="Doświadczenia"
        title="Przykładowe realizacje"
        description="Pracuję dla sektorów ochrony, logistyki, turytyki etc. — adaptacja do wszelakich potrzeb biznesowych."
      />
      <div className="grid grid--projects">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className="glass card project-card"
            data-reveal
            data-reveal-delay={`${index + 1}`}
          >
            <div className="project-card__label">{project.label}</div>
            <div>
              <div className="project-card__title">{project.title}</div>
              <p>{project.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
