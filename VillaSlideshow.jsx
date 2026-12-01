import { memo, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import assetUrl from '../../utils/assetUrl'

const INTERVAL = 5000 // ms per slide
const FADE = 600 // ms cross-fade

const pad = (n) => String(n).padStart(2, '0')

/** True while the visitor has "reduce motion" turned on (live-updates). */
function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduced
}

/**
 * Auto-playing villa slideshow (fade, 5 s, loops). Controlled: the parent owns
 * `active` so other UI (e.g. the villa names beside it) can select a slide.
 *
 * - Prev/next arrows, progress dots, swipe on touch, ← → keys when focused
 * - Any manual change restarts the 5 s timer
 * - Pauses on hover, keyboard focus, when scrolled off-screen or the tab is hidden
 * - No autoplay or fade for visitors with "reduce motion" on
 * - Loads only the current, next and already-seen images
 *
 * slides: [{ name, bedrooms, architect, image, srcSet?: [[url, width]], alt }]
 */
function VillaSlideshow({ slides, active, onSelect, framed = true }) {
  const count = slides.length
  const reduced = useReducedMotion()
  const rootRef = useRef(null)
  const touchX = useRef(null)
  const remaining = useRef(INTERVAL)

  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [onScreen, setOnScreen] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)
  const [seen, setSeen] = useState(() => new Set([0]))

  const next = (active + 1) % count
  const autoplay = !reduced && count > 1
  const paused = hovered || focused || !onScreen || !tabVisible

  const go = (i) => onSelect(((i % count) + count) % count)

  // Remember which slides have been shown so their images stay mounted (no re-download / flash)
  if (!seen.has(active)) setSeen(new Set(seen).add(active))

  // Pause when the slideshow leaves the viewport
  useEffect(() => {
    const node = rootRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.25 })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  // Pause while the browser tab is hidden
  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // Each new slide (auto or manual) gets a fresh 5 s
  useEffect(() => {
    remaining.current = INTERVAL
  }, [active])

  // Timer: resumes with the time left after a pause, so it stays in step with the progress bar
  useEffect(() => {
    if (!autoplay || paused) return
    const start = performance.now()
    const t = setTimeout(() => onSelect((a) => (a + 1) % count), remaining.current)
    return () => {
      clearTimeout(t)
      remaining.current = Math.max(0, remaining.current - (performance.now() - start))
    }
  }, [active, autoplay, paused, count, onSelect])

  const slide = slides[active]
  const arrowBtn =
    'grid h-10 w-10 place-items-center rounded-full bg-navy-950/35 text-white ring-1 ring-white/30 backdrop-blur-sm transition-colors duration-300 hover:bg-gold-500 hover:ring-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:h-11 sm:w-11'

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Villa designs"
      tabIndex={0}
      className={`group relative w-full overflow-hidden bg-navy-800 outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
        framed ? 'rounded-card shadow-lift ring-1 ring-white/25' : ''
      } aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/4]`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setFocused(true)} // keyboard focus only, not mouse clicks
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(active + 1)
        if (e.key === 'ArrowLeft') go(active - 1)
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      {/* Images: stacked and cross-faded */}
      {slides.map((s, i) => {
        if (!(seen.has(i) || i === active || i === next)) return null
        const isActive = i === active
        return (
          <img
            key={s.name}
            src={assetUrl(s.image)}
            srcSet={s.srcSet ? s.srcSet.map(([u, w]) => `${assetUrl(u)} ${w}w`).join(', ') : undefined}
            sizes="(min-width: 1024px) 42vw, 100vw"
            alt={isActive ? s.alt : ''}
            aria-hidden={!isActive}
            loading={i === 0 ? 'lazy' : 'eager'} // next slide is preloaded while the current one shows
            decoding="async"
            draggable={false}
            className="absolute inset-0 h-full w-full select-none object-cover ease-out"
            style={{
              opacity: isActive ? 1 : 0,
              transitionProperty: 'opacity',
              transitionDuration: reduced ? '0ms' : `${FADE}ms`,
            }}
          />
        )
      })}

      {/* Legibility shade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(7,15,31,0.45)_0%,rgba(7,15,31,0)_26%,rgba(7,15,31,0)_50%,rgba(7,15,31,0.82)_100%)]"
      />

      {/* Counter */}
      <div className="pointer-events-none absolute left-5 top-5 font-display text-[13px] tracking-[0.18em] text-white sm:left-6 sm:top-6">
        <span className="font-semibold text-gold-200">{pad(active + 1)}</span>
        <span className="text-white/60"> / {pad(count)}</span>
      </div>

      {/* Arrows */}
      {count > 1 && (
        <div className="absolute right-4 top-4 flex gap-2 sm:right-5 sm:top-5">
          <button type="button" className={arrowBtn} onClick={() => go(active - 1)} aria-label="Previous villa">
            <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <button type="button" className={arrowBtn} onClick={() => go(active + 1)} aria-label="Next villa">
            <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>
      )}

      {/* Villa details + progress dots */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white sm:p-6 lg:p-7">
        <div aria-live={autoplay && !paused ? 'off' : 'polite'} aria-atomic="true">
          <p key={`n${active}`} className={`${reduced ? '' : 'animate-fade-in'} font-display text-[22px] font-semibold uppercase leading-tight tracking-[0.04em] sm:text-[26px] lg:text-[clamp(22px,1.8vw,30px)]`}>
            Villa {slide.name}
          </p>
          <p key={`d${active}`} className={`${reduced ? '' : 'animate-fade-in'} mt-1.5 text-[13px] uppercase tracking-[0.14em] text-white/85 sm:text-sm`}>
            {slide.bedrooms} <span className="mx-1.5 text-gold-300">·</span> {slide.architect}
          </p>
        </div>

        {count > 1 && (
          <div className="mt-4 flex items-center gap-2 sm:mt-5">
            {slides.map((s, i) => {
              const isActive = i === active
              return (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show Villa ${s.name}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group/dot relative -my-3 py-3 focus-visible:outline-none"
                >
                  <span
                    className={`relative block h-[3px] overflow-hidden rounded-full transition-all duration-500 group-focus-visible/dot:ring-2 group-focus-visible/dot:ring-gold-300 ${
                      isActive ? 'w-10 bg-white/30 sm:w-12' : 'w-5 bg-white/45 group-hover/dot:bg-white/80 sm:w-6'
                    }`}
                  >
                    {isActive && (
                      <span
                        key={active}
                        className={`absolute inset-y-0 left-0 rounded-full bg-gold-300 ${autoplay ? 'villa-progress' : 'w-full'}`}
                        style={autoplay ? { animationDuration: `${INTERVAL}ms`, animationPlayState: paused ? 'paused' : 'running' } : undefined}
                      />
                    )}
                  </span>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default memo(VillaSlideshow)
