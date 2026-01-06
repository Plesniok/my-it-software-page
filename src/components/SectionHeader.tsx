type SectionHeaderProps = {
  id: string
  eyebrow: string
  title: string
  description: string
}

export function SectionHeader({ id, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="section__header" data-reveal>
      <div className="section__eyebrow">{eyebrow}</div>
      <h2 id={id}>{title}</h2>
      <p>{description}</p>
    </div>
  )
}
