import { ChevronDown } from 'lucide-react'
import assetUrl from '../../utils/assetUrl'
import BrushStroke from './BrushStroke'
import HeroSlideshow from './HeroSlideshow'
import PromoHeroWordmark from './PromoHeroWordmark'

/**
 * Promo hero (Binghatti "coming soon" style).
 * - hero.image set: full-width banner shown whole (never cropped), optional portrait hero.mobileImage for phones.
 * - no image yet: a designed black hero with brush-stroke accents.
 * hero.showText adds the title / price / CTA on top of (or below) the banner.
 * - hero.slides set: same designed hero, with a crossfading photo slideshow as its background.
 */
export default function PromoHero({ hero, brand }) {
  const slides = hero.slides?.length ? hero.slides : null
  const hasImage = !!hero.image && !slides
  const text = hero.showText !== false || !hasImage
  const wordmark = hero.variant === 'wordmark' // The Arts District style (wordmark + script + price row)

  return (
    <section className="promo-hero relative isolate overflow-hidden bg-[#0b0b0c] text-white" aria-label={hero.title}>
      {!hero.hideTopBar && (
        <div className="absolute inset-x-0 top-0 z-20">
          <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-5 sm:px-8">
            <span className="font-display text-[15px] font-semibold tracking-[0.04em] sm:text-base">
              {brand}
              <span className="ml-2 hidden text-[11px] font-medium uppercase tracking-[0.28em] text-white/55 sm:inline">
                Dubai Properties
              </span>
            </span>
            <a
              href="#register"
              className="rounded-full border border-white/35 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#0b0b0c] sm:px-5 sm:text-xs"
            >
              Register
            </a>
          </div>
        </div>
      )}

      {hasImage ? (
        <div className="relative">
          <picture>
            {hero.mobileImage && <source media="(max-width: 767px)" srcSet={assetUrl(hero.mobileImage)} />}
            <img
              src={assetUrl(hero.image)}
              alt={hero.imageAlt || hero.title}
              fetchPriority="high"
              decoding="async"
              className="block h-auto w-full"
            />
          </picture>
          {text && (
            <>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
              <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1320px] px-5 pb-8 sm:px-8 sm:pb-14">
                <HeroText hero={hero} align="left" />
              </div>
            </>
          )}
        </div>
      ) : (
        <div
          className={
            wordmark
              ? 'relative flex min-h-[100svh] items-center justify-center px-5 pb-10 pt-14 sm:min-h-[max(640px,100svh)] sm:items-start sm:px-8 sm:pb-[12vh] sm:pt-[9vh]'
              : 'relative flex min-h-[640px] items-center justify-center px-5 pb-20 pt-28 sm:min-h-[92svh] sm:px-8'
          }
        >
          {/* Atmosphere: warm glows + brush strokes + fine grain */}
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            {slides ? (
              <>
                <HeroSlideshow slides={slides} holdMs={hero.slideHoldMs} fadeMs={hero.slideFadeMs} />
                {/* Darkening so the white text stays readable on every photo */}
                {wordmark ? (
                  <>
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/85 sm:to-black/25" />
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 bg-black/45" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />
                  </>
                )}
              </>
            ) : (
              <>
                <div className="absolute -left-[15%] top-[10%] h-[60vmax] w-[60vmax] rounded-full bg-[#F26A21]/20 blur-[120px]" />
                <div className="absolute -right-[20%] bottom-[-10%] h-[55vmax] w-[55vmax] rounded-full bg-[#D62828]/20 blur-[130px]" />
                <BrushStroke
                  color="#F26A21"
                  seed={4}
                  className="absolute left-[-8%] top-[9%] sm:top-[16%] h-[110px] w-[70%] -rotate-[8deg] opacity-80 sm:h-[160px] sm:w-[55%]"
                />
                <BrushStroke
                  color="#D62828"
                  seed={9}
                  className="absolute bottom-[14%] right-[-10%] h-[90px] w-[65%] rotate-[6deg] opacity-75 sm:h-[140px] sm:w-[48%]"
                />
              </>
            )}
            <div className="promo-grain absolute inset-0 opacity-[0.18] mix-blend-overlay" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.75)_100%)]" />
          </div>
          {wordmark ? <PromoHeroWordmark hero={hero} /> : <HeroText hero={hero} align="center" />}
          {!wordmark && (
            <a
              href="#register"
              aria-label="Scroll to registration form"
              className="absolute bottom-6 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-white/25 text-white/70 transition-colors hover:border-white hover:text-white"
            >
              <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
            </a>
          )}
        </div>
      )}
    </section>
  )
}

function HeroText({ hero, align }) {
  const center = align === 'center'
  return (
    <div className={`relative ${center ? 'mx-auto max-w-4xl text-center' : 'max-w-4xl'}`}>
      {hero.eyebrow && (
        <p className="font-display text-xs font-semibold uppercase tracking-[0.42em] text-white/70 sm:text-sm">{hero.eyebrow}</p>
      )}
      <h1 className="mt-4 font-display text-[44px] font-semibold leading-[1.02] tracking-[-0.02em] sm:text-7xl lg:text-[96px]">
        {hero.title}
      </h1>
      {hero.status && (
        <p
          className={`mt-6 inline-flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.34em] text-[#FF8A4C] sm:text-base ${
            center ? 'justify-center' : ''
          }`}
        >
          <span aria-hidden="true" className="h-px w-8 bg-current sm:w-12" />
          {hero.status}
          <span aria-hidden="true" className="h-px w-8 bg-current sm:w-12" />
        </p>
      )}
      {hero.price && (
        <p className="mt-6 text-base text-white/75 sm:text-lg">
          {hero.priceLabel} <strong className="font-display text-2xl font-semibold text-white sm:text-[32px]">{hero.price}</strong>
        </p>
      )}
      {hero.ctaLabel && (
        <a
          href="#register"
          className="promo-btn mt-9 inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-8 font-display text-[12px] font-semibold uppercase tracking-[0.16em] sm:px-10 sm:text-sm sm:tracking-[0.2em]"
        >
          {hero.ctaLabel}
        </a>
      )}
    </div>
  )
}
