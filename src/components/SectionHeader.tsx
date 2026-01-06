type SectionHeaderProps = {
  id: string
  eyebrow: string
  title: string
  description: string
}

export function SectionHeader({ id, eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-1" data-reveal>
      <div className="text-xs uppercase tracking-[0.12em] text-slate-400">{eyebrow}</div>
      <h2 id={id} className="text-2xl font-semibold text-slate-50 md:text-3xl">
        {title}
      </h2>
      <p className="max-w-3xl text-slate-400">{description}</p>
    </div>
  )
}
