import { useEffect } from 'react'
import './App.css'

const services = [
  {
    title: 'Aplikacje web/desktop/mobile',
    description:
      'Frontend w React+Vite+TS, Flutter (web/mobile) i Tauri (desktop). Spójny design, wydajność i gotowość na skalowanie.',
    items: ['SPA/MPA', 'React web', 'Flutter web/mobile', 'Tauri desktop'],
  },
  {
    title: 'Back-end i API',
    description:
      'API w JAVA Spring, Node.js/Express lub Python FastAPI, kolejki (RabbitMQ), logika biznesowa i integracje.',
    items: ['JAVA Spring', 'Python FastAPI', 'REST/Socket', 'PostgreSQL', 'RabbitMQ'],
  },
  {
    title: 'Doradztwo techniczne',
    description:
      'Analiza architektury, audyty kodu i automatyzacja procesów (CI/CD, monitoring). Z naciskiem na czysty kod i koszty.',
    items: ['CI/CD GitLab', 'Docker/Compose', 'Code review i roadmapy'],
  },
]

const projects = [
  {
    label: '01',
    title: 'Platforma B2B',
    text: 'Usprawnienie przepływu zamówień i raportów dzięki panelowi partnerskiemu z rolami i uprawnieniami.',
  },
  {
    label: '02',
    title: 'System raportowania',
    text: 'Modułowy dashboard do analityki operacyjnej z eksportami danych i automatycznymi alertami.',
  },
  {
    label: '03',
    title: 'Integracje zewnętrzne',
    text: 'Łączenie usług (płatności, CRM, magazyn) w jednolity ekosystem z monitoringiem błędów.',
  },
]

const steps = [
  {
    title: 'Rozpoznanie',
    text: 'Zbieram cele biznesowe, priorytety i ograniczenia, by zaproponować realny plan działania.',
  },
  {
    title: 'Projekt i implementacja',
    text: 'Przygotowuję architekturę, makiety oraz iteracyjne wdrożenia z regularnym feedbackiem.',
  },
  {
    title: 'Stabilizacja',
    text: 'Automatyczne testy, monitoring i dokumentacja, aby produkt był gotowy na dalszy rozwój.',
  },
]

function useRevealOnScroll() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!elements.length) return

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const revealImmediately = () => elements.forEach((el) => el.classList.add('is-visible'))

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealImmediately()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const delayStep = Number(el.dataset.revealDelay || 0)
            if (!Number.isNaN(delayStep) && !el.style.animationDelay) {
              el.style.animationDelay = `${delayStep * 70}ms`
            }
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.02, rootMargin: '0px 0px -5% 0px' },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}

function App() {
  useRevealOnScroll()
  return (
    <div className="page">
      <div className="background-texture" />
      <div className="fog" aria-hidden="true" />
      <div className="noise" />
      <div className="orbs" aria-hidden="true">
        <span className="orb orb--one" />
        <span className="orb orb--two" />
        <span className="orb orb--three" />
        <span className="orb orb--four" />
        <span className="orb orb--five" />
        <span className="orb orb--six" />
        <span className="orb orb--seven" />
      </div>

      <div className="content">
        <nav className="topbar glass" data-reveal>
          <div className="brand">
            <img
              src="/myit-horizontal-white.png"
              alt="MyIT Software logo"
              className="brand__logo"
            />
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

      <header className="hero">
        <div className="hero__grid">
          <div className="hero__content" data-reveal>
            <h1>
              Tworzę oprogramowanie, które realnie usprawnia biznes i zostaje z
              Tobą na lata.
            </h1>
            <p className="hero__lead">
              Od 2022 rozwijam oprogramowanie w firmie produktowej (frontend/backend/devops),
              a od tego roku zacząłem uczestniczyć w projektach jako niezależny developer. Zawsze
              stawiam na czysty kod, profesjonalne podejście, automatyzację i transparentną współpracę.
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
                <span className="meta__value">Backend • Integracje • Aplikacje web/mobile/desktop • Automatyzacja</span>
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
              Dojrzałe procesy produktowe i techniczne, bez korporacyjnej zwłoki. Dostajesz partnera, który myśli
              biznesowo oraz prototypuje szybko.
            </p>
            <ul className="aside__list">
              <li>Frontend: React+Vite+TS, Flutter web/mobile, Tauri</li>
              <li>Backend: Java Spring, Node.js/Express, Python FastAPI, Socket/REST</li>
              <li>DevOps: Docker/Compose, CI/CD (GitLab), zarządzanie env</li>
            </ul>
          </div>
        </div>
      </header>

      <section className="ribbon glass" id="oferta" data-reveal data-reveal-delay="1">
        <div>
          <div className="ribbon__label">Wartość</div>
          <div className="ribbon__value">
            Od strategii, przez development, po opiekę produkcyjną — jeden partner, jedna odpowiedzialność.
          </div>
        </div>
        <div className="ribbon__divider" />
        <div>
          <div className="ribbon__label">Technologie</div>
          <div className="ribbon__value">
            React/Vite/TS, Flutter, Tauri • Java Spring, Node.js/Express, Python FastAPI • PostgreSQL, RabbitMQ • Docker,
            CI/CD GitLab.
          </div>
        </div>
        <div className="ribbon__divider" />
        <div>
          <div className="ribbon__label">Model</div>
          <div className="ribbon__value">Projektowo lub stałe wsparcie (solo lub zaufany zespół).</div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="section__header" data-reveal>
          <div className="section__eyebrow">Oferta</div>
          <h2 id="services-title">Co robi MyIT Software</h2>
          <p>
            Rozwiązania szyte na miarę: od produktu 0→1 po rozwój istniejących systemów. Czysty kod, optymalizacja
            kosztów i automatyzacja procesów.
          </p>
        </div>
        <div className="grid grid--services">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="glass card service-card"
              data-reveal
              data-reveal-delay={`${index + 1}`}
            >
              <div className="service-card__head">
                <div className="card__title">{service.title}</div>
              </div>
              <p>{service.description}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="projects-title">
        <div className="section__header" data-reveal>
          <div className="section__eyebrow">Doświadczenia</div>
          <h2 id="projects-title">Przykładowe realizacje</h2>
          <p>
            Pracuję dla sektorów ochrony, logistyki, turytyki etc. — adaptacja do wszelakich potrzeb biznesowych.
          </p>
        </div>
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

      <section className="section" aria-labelledby="process-title">
        <div className="section__header" data-reveal>
          <div className="section__eyebrow">Sposób pracy</div>
          <h2 id="process-title">Przejrzysty proces</h2>
          <p>
            Klarowne etapy, krótkie pętle feedbacku i transparentność na każdym kroku. Ty kontrolujesz tempo i priorytety.
          </p>
        </div>
        <div className="grid grid--steps">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="glass card step-card"
              data-reveal
              data-reveal-delay={`${index + 1}`}
            >
              <div className="step-card__dot" aria-hidden="true" />
              <div>
                <div className="card__title">{step.title}</div>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta glass" id="kontakt" data-reveal data-reveal-delay="1">
        <div>
          <div className="cta__label">Kontakt</div>
          <h3>Porozmawiajmy o Twoim projekcie</h3>
          <p>
            Wyślij kilka zdań o propozycją, a wrócę z konkretną propozycją techniczną i zakresem czasowym — bez slajdów,
            tylko konkret.
          </p>
        </div>
        <div className="cta__actions">
          <a className="button button--primary" href="mailto:damian.lesniok@myitsoftware.net">
            damian.lesniok@myitsoftware.net
          </a>
          <a className="button button--ghost" href="https://www.linkedin.com/in/damian-le%C5%9Bniok-477b5a232/" target="_blank" rel="noreferrer">
            Profil LinkedIn
          </a>
        </div>
      </section>
      </div>
      
    </div>
  )
}

export default App
