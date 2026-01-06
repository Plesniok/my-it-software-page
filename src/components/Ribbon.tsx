export function Ribbon() {
  return (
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
  )
}
