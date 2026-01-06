export function Topbar() {
  return (
    <nav className="topbar glass" data-reveal>
      <div className="brand">
        <img src="/myit-horizontal-white.png" alt="MyIT Software logo" className="brand__logo" />
      </div>
      <div className="topbar__right">
        <div className="topbar__links">
          <a href="#oferta">Oferta</a>
          <a href="#projects-title">Realizacje</a>
          <a href="#process-title">Proces</a>
        </div>
        <a className="chip" href="#kontakt">
          Kontakt
        </a>
      </div>
    </nav>
  )
}
