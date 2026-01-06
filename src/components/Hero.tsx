export function Hero() {
  const glassCard = 'rounded-2xl border border-white/15 bg-white/5 backdrop-blur-xl shadow-card'
  const buttonBase =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition border'
  const primaryButton = `${buttonBase} border-white/30 bg-gradient-to-r from-[#8de3ff] to-[#9fb1ff] text-slate-900 shadow-[0_10px_25px_rgba(141,227,255,0.25)] animate-glow-pulse hover:border-white/60`
  const ghostButton = `${buttonBase} border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10`

  return (
    <header className="relative flex flex-col gap-7 overflow-hidden">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
        <div className="flex flex-col gap-4" data-reveal>
          <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-slate-50 md:text-5xl">
            Tworzę oprogramowanie, które realnie usprawnia biznes i zostaje z Tobą na lata.
          </h1>
          <p className="max-w-3xl text-lg text-slate-400">
            Od 2022 rozwijam oprogramowanie w firmie produktowej (frontend/backend/devops), a od tego roku zacząłem
            uczestniczyć w projektach jako niezależny developer. Zawsze stawiam na czysty kod, profesjonalne podejście,
            automatyzację i transparentną współpracę.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a className={primaryButton} href="#kontakt">
              Porozmawiajmy
            </a>
            <a className={ghostButton} href="#oferta">
              Zobacz ofertę
            </a>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className={`${glassCard} border-l-2 border-white/25 p-3`} data-reveal data-reveal-delay="1">
              <span className="text-xs uppercase tracking-[0.12em] text-slate-400">Specjalizacja</span>
              <span className="mt-2 block font-semibold text-slate-50">
                Backend • Integracje • Aplikacje web/mobile/desktop • Automatyzacja
              </span>
            </div>
            <div className={`${glassCard} border-l-2 border-white/25 p-3`} data-reveal data-reveal-delay="2">
              <span className="text-xs uppercase tracking-[0.12em] text-slate-400">Styl pracy</span>
              <span className="mt-2 block font-semibold text-slate-50">iteracyjnie • transparentnie • czysty kod</span>
            </div>
            <div className={`${glassCard} border-l-2 border-white/25 p-3`} data-reveal data-reveal-delay="3">
              <span className="text-xs uppercase tracking-[0.12em] text-slate-400">Skalowanie</span>
              <span className="mt-2 block font-semibold text-slate-50">
                W razie potrzeby projektu dołączam sprawdzonych specjalistów z branży
              </span>
            </div>
          </div>
        </div>

        <div
          className="relative rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl shadow-card"
          data-reveal
          data-reveal-delay="1"
        >
          <div className="mb-3 inline-flex rounded-full border border-white/16 bg-white/10 px-3 py-2 text-sm font-semibold text-white">
            3+ lat / 20+ projektów
          </div>
          <h3 className="mb-2 text-xl font-semibold text-slate-50">Twoja przewaga</h3>
          <p className="text-slate-400">
            Dojrzałe procesy produktowe i techniczne, bez korporacyjnej zwłoki. Dostajesz partnera, który myśli biznesowo
            oraz prototypuje szybko.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-200">
            <li>Frontend: React+Vite+TS, Flutter web/mobile, Tauri</li>
            <li>Backend: Java Spring, Node.js/Express, Python FastAPI, Socket/REST</li>
            <li>DevOps: Docker/Compose, CI/CD (GitLab), zarządzanie env</li>
          </ul>
        </div>
      </div>
    </header>
  )
}
