export function Hero() {
  return (
    <header className="hero">
      <div className="hero__grid">
        <div className="hero__content" data-reveal>
          <h1>
            Tworzę oprogramowanie, które realnie usprawnia biznes i zostaje z Tobą na lata.
          </h1>
          <p className="hero__lead">
            Od 2022 rozwijam oprogramowanie w firmie produktowej (frontend/backend/devops), a od tego roku zacząłem
            uczestniczyć w projektach jako niezależny developer. Zawsze stawiam na czysty kod, profesjonalne podejście,
            automatyzację i transparentną współpracę.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#kontakt">
              Porozmawiajmy
            </a>
            <a className="button button--ghost" href="#oferta">
              Zobacz ofertę
            </a>
          </div>
          <div className="hero__meta">
            <div className="meta glass" data-reveal data-reveal-delay="1">
              <span className="meta__label">Specjalizacja</span>
              <span className="meta__value">
                Backend • Integracje • Aplikacje web/mobile/desktop • Automatyzacja
              </span>
            </div>
            <div className="meta glass" data-reveal data-reveal-delay="2">
              <span className="meta__label">Styl pracy</span>
              <span className="meta__value">iteracyjnie • transparentnie • czysty kod</span>
            </div>
            <div className="meta glass" data-reveal data-reveal-delay="3">
              <span className="meta__label">Skalowanie</span>
              <span className="meta__value">W razie potrzeby projektu dołączam sprawdzonych specjalistów z branży</span>
            </div>
          </div>
        </div>

        <div className="hero__aside glass" data-reveal data-reveal-delay="1">
          <div className="badge">3+ lat / 20+ projektów</div>
          <h3>Twoja przewaga</h3>
          <p>
            Dojrzałe procesy produktowe i techniczne, bez korporacyjnej zwłoki. Dostajesz partnera, który myśli biznesowo
            oraz prototypuje szybko.
          </p>
          <ul className="aside__list">
            <li>Frontend: React+Vite+TS, Flutter web/mobile, Tauri</li>
            <li>Backend: Java Spring, Node.js/Express, Python FastAPI, Socket/REST</li>
            <li>DevOps: Docker/Compose, CI/CD (GitLab), zarządzanie env</li>
          </ul>
        </div>
      </div>
    </header>
  )
}
