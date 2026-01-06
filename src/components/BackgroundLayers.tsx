export function BackgroundLayers() {
  return (
    <>
      <div className="fixed inset-0 -z-20 bg-gradient-to-br from-[#0f0f12] via-[#16171c] to-[#0f1014]" />

      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-20 -top-14 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.28),transparent_60%)] blur-[45px] opacity-70" />
        <div className="absolute -right-10 -bottom-2 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22),transparent_60%)] blur-[45px] opacity-70" />
      </div>

      <div
        className={`pointer-events-none fixed inset-0 -z-10 bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")]`}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <span
          className="absolute left-[6%] top-[4%] h-[260px] w-[260px] rounded-full blur-[18px] opacity-80 mix-blend-screen animate-float-slow"
          style={{
            background:
              'radial-gradient(circle, rgba(141, 227, 255, 0.62), rgba(144, 118, 255, 0.12))',
          }}
        />
        <span
          className="absolute right-[10%] top-[18%] h-[220px] w-[220px] rounded-full blur-[18px] opacity-80 mix-blend-screen animate-float-slow"
          style={{
            background:
              'radial-gradient(circle, rgba(151, 229, 255, 0.6), rgba(156, 126, 255, 0.12))',
            animationDuration: '18s',
            animationDelay: '-3s',
          }}
        />
        <span
          className="absolute bottom-[-4%] left-[8%] h-[380px] w-[380px] rounded-full blur-[18px] opacity-80 mix-blend-screen animate-float-slow"
          style={{
            background:
              'radial-gradient(circle, rgba(131, 214, 255, 0.6), rgba(136, 108, 255, 0.12))',
            animationDuration: '20s',
          }}
        />
        <span
          className="absolute bottom-[6%] right-[-6%] h-[280px] w-[280px] rounded-full blur-[18px] opacity-80 mix-blend-screen animate-float-slow"
          style={{
            background:
              'radial-gradient(circle, rgba(150, 220, 255, 0.58), rgba(150, 120, 255, 0.12))',
            animationDuration: '18s',
            animationDelay: '-6s',
          }}
        />
        <span
          className="absolute right-[26%] top-1/2 h-[200px] w-[200px] rounded-full blur-[18px] opacity-80 mix-blend-screen animate-float-slow"
          style={{
            background:
              'radial-gradient(circle, rgba(140, 210, 255, 0.58), rgba(150, 110, 255, 0.1))',
            animationDuration: '16s',
            animationDelay: '-2s',
          }}
        />
        <span
          className="absolute right-[42%] top-[8%] h-[180px] w-[180px] rounded-full blur-[18px] opacity-80 mix-blend-screen animate-float-slow"
          style={{
            background:
              'radial-gradient(circle, rgba(165, 235, 255, 0.64), rgba(160, 130, 255, 0.12))',
            animationDuration: '22s',
          }}
        />
        <span
          className="absolute bottom-[18%] left-[62%] h-[220px] w-[220px] rounded-full blur-[18px] opacity-80 mix-blend-screen animate-float-slow"
          style={{
            background:
              'radial-gradient(circle, rgba(150, 230, 255, 0.6), rgba(150, 118, 255, 0.12))',
            animationDuration: '19s',
            animationDelay: '-4s',
          }}
        />
      </div>
    </>
  )
}
