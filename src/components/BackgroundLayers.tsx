export function BackgroundLayers() {
  return (
    <>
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
    </>
  )
}
