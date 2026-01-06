export function CtaSection() {
  return (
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
        <a
          className="button button--ghost"
          href="https://www.linkedin.com/in/damian-le%C5%9Bniok-477b5a232/"
          target="_blank"
          rel="noreferrer"
        >
          Profil LinkedIn
        </a>
      </div>
    </section>
  )
}
