import { useEffect } from 'react'

// Adds `is-visible` to elements tagged with data-reveal as they enter viewport
export function useRevealOnScroll() {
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
