export function Topbar() {
  const navShell =
    'sticky top-4 z-20 mb-8 flex flex-wrap items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 backdrop-blur-xl shadow-card'
  const linkClasses = 'text-sm font-medium text-slate-400 transition hover:text-white'

  return (
    <nav className={navShell} data-reveal>
      <div className="inline-flex items-center gap-2">
        <img src="/myit-horizontal-white.png" alt="MyIT Software logo" className="h-16 w-auto" />
      </div>
      <div className="flex flex-wrap items-center gap-3 md:ml-auto md:justify-end">
        <div className="hidden items-center gap-4 md:flex">
          <a className={linkClasses} href="#oferta">
            Oferta
          </a>
          <a className={linkClasses} href="#projects-title">
            Realizacje
          </a>
          <a className={linkClasses} href="#process-title">
            Proces
          </a>
        </div>
        <a
          className="ml-auto inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/15"
          href="#kontakt"
        >
          Kontakt
        </a>
      </div>
    </nav>
  )
}
