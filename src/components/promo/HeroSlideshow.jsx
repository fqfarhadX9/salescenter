import { useEffect, useState } from 'react'
import assetUrl from '../../utils/assetUrl'

const MOBILE_QUERY = '(max-width: 767px)'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/**
 * Full-bleed background slideshow with a slow cinematic crossfade.
 *
 * slides: [{ desktop, mobile, alt }] — mobile is the portrait image used up to 767px.
 * holdMs: how long each image stays fully visible; fadeMs: crossfade length.
 *
 * - The incoming image fades in ON TOP of the outgoing one, so there is never a dark dip.
 * - The next image is only shown once it has loaded (no flash / blank frame).
 * - Very subtle slow zoom while each image is on screen (off for reduced motion).
 * - prefers-reduced-motion: no zoom and no auto-advance (first image stays).
 * - Pauses while the browser tab is hidden; all timers are cleared on unmount.
 */
export default function HeroSlideshow({ slides, holdMs = 5000, fadeMs = 2200 }) {
  const [active, setActive] = useState(0)
  const [previous, setPrevious] = useState(null)
  const [loaded, setLoaded] = useState(() => new Set([0]))
  const [reduced, setReduced] = useState(prefersReducedMotion)
  const count = slides.length

  // Follow the reduced-motion setting live
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Preload the images for the current screen size (portrait on phones, wide otherwise)
  useEffect(() => {
    if (count < 2) return
    let cancelled = false
    const isMobile = window.matchMedia(MOBILE_QUERY).matches
    const imgs = slides.map((s, i) => {
      if (i === 0) return null
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        const done = () => !cancelled && setLoaded((prev) => (prev.has(i) ? prev : new Set(prev).add(i)))
        if (img.decode) img.decode().then(done, done)
        else done()
      }
      img.src = assetUrl((isMobile && s.mobile) || s.desktop)
      return img
    })
    return () => {
      cancelled = true
      imgs.forEach((img) => img && (img.onload = null))
    }
  }, [slides, count])

  // Advance: hold, then crossfade to the next loaded image; loops forever
  useEffect(() => {
    if (count < 2 || reduced) return
    let timer
    const next = (active + 1) % count
    const schedule = (delay) => {
      timer = window.setTimeout(() => {
        if (document.hidden || !loaded.has(next)) return schedule(600) // wait for tab / image, then retry
        setPrevious(active)
        setActive(next)
      }, delay)
    }
    // first image: wait the hold time; later images: hold time after their fade has finished
    schedule(holdMs + (previous === null ? 0 : fadeMs))
    return () => window.clearTimeout(timer)
  }, [active, previous, count, reduced, loaded, holdMs, fadeMs])

  return (
    <div
      aria-hidden="true"
      className={`hero-slideshow absolute inset-0 z-0 ${reduced ? 'hero-slideshow--static' : ''}`}
      style={{ '--slide-fade': `${fadeMs}ms`, '--slide-zoom': `${holdMs + fadeMs * 2}ms` }}
    >
      {slides.map((s, i) => {
        const state = i === active ? 'active' : i === previous ? 'previous' : 'idle'
        // Only mount images that are on screen or already preloaded (keeps first paint light)
        if (state === 'idle' && !loaded.has(i)) return null
        return (
          <picture key={s.desktop} className={`hero-slide hero-slide--${state} ${previous === null ? 'hero-slide--intro' : ''}`}>
            {s.mobile && <source media={MOBILE_QUERY} srcSet={assetUrl(s.mobile)} />}
            <img
              src={assetUrl(s.desktop)}
              alt=""
              decoding="async"
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </picture>
        )
      })}
    </div>
  )
}
