export function CtaSection() {
  const buttonBase =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition border'
  const primaryButton = `${buttonBase} border-white/30 bg-gradient-to-r from-[#8de3ff] to-[#9fb1ff] text-slate-900 shadow-[0_10px_25px_rgba(141,227,255,0.25)] animate-glow-pulse hover:border-white/60`
  const ghostButton = `${buttonBase} border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10`

  return (
    <section
      className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl shadow-card md:flex-row md:items-center"
      id="kontakt"
      data-reveal
      data-reveal-delay="1"
    >
      <div className="space-y-2">
        <div className="text-xs uppercase tracking-[0.08em] text-slate-400">Kontakt</div>
        <h3 className="text-2xl font-semibold text-slate-50">Porozmawiajmy o Twoim projekcie</h3>
        <p className="text-slate-400">
          Wyślij kilka zdań o propozycją, a wrócę z konkretną propozycją techniczną i zakresem czasowym — bez slajdów,
          tylko konkret.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <a className={primaryButton} href="mailto:damian.lesniok@myitsoftware.net">
          damian.lesniok@myitsoftware.net
        </a>
        <a className={ghostButton} href="https://www.linkedin.com/in/damian-le%C5%9Bniok-477b5a232/" target="_blank" rel="noreferrer">
          Profil LinkedIn
        </a>
      </div>
    </section>
  )
}
