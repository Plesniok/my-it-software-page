export function Ribbon() {
  return (
    <section
      className="mt-10 grid grid-cols-1 gap-4 rounded-2xl border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-xl shadow-card md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center"
      id="oferta"
      data-reveal
      data-reveal-delay="1"
    >
      <div className="flex flex-col gap-1">
        <div className="text-xs uppercase tracking-[0.14em] text-slate-400">Wartość</div>
        <div className="text-base font-semibold text-slate-50">
          Od strategii, przez development, po opiekę produkcyjną — jeden partner, jedna odpowiedzialność.
        </div>
      </div>
      <div className="hidden h-full min-h-[54px] w-px bg-white/15 md:block" />
      <div className="flex flex-col gap-1">
        <div className="text-xs uppercase tracking-[0.14em] text-slate-400">Technologie</div>
        <div className="text-base font-semibold text-slate-50">
          React/Vite/TS, Flutter, Tauri • Java Spring, Node.js/Express, Python FastAPI • PostgreSQL, RabbitMQ • Docker,
          CI/CD GitLab.
        </div>
      </div>
      <div className="hidden h-full min-h-[54px] w-px bg-white/15 md:block" />
      <div className="flex flex-col gap-1">
        <div className="text-xs uppercase tracking-[0.14em] text-slate-400">Model</div>
        <div className="text-base font-semibold text-slate-50">
          Projektowo lub stałe wsparcie (solo lub zaufany zespół).
        </div>
      </div>
    </section>
  )
}
