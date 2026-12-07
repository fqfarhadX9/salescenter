import '@fontsource/italiana/400.css'
import '@fontsource/marcellus/400.css'
import '@fontsource/mrs-saint-delafield/400.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import assetUrl from '../../utils/assetUrl'

/** UAE Dirham sign (D with two bars), drawn as SVG so it shows on every device/font. */
export function DirhamSign({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={className} fill="none" stroke="currentColor">
      <path d="M24 10 V90 H46 C74 90 88 72 88 50 C88 28 74 10 46 10 Z" strokeWidth="9" strokeLinejoin="round" />
      <path d="M4 40 H96 M4 60 H96" strokeWidth="7" strokeLinecap="round" />
    </svg>
  )
}

/**
 * "The Arts District" hero content: wordmark, tagline, script "Coming Soon" and the
 * pre-launch price row (3 columns on desktop, stacked on phones). All text from hero config.
 */
export default function PromoHeroWordmark({ hero }) {
  const w = hero.wordmark || {}
  return (
    <div className="arts-hero relative mx-auto flex w-full max-w-[1180px] flex-col items-center text-center">
      {/* Wordmark: an uploaded logo image (w.logoSrc) or the text version */}
      <h1 className="flex flex-col items-center">
        {w.logoSrc ? (
          <img src={assetUrl(w.logoSrc)} alt={hero.title} className="h-auto w-[min(62vw,380px)]" />
        ) : (
          <>
            {w.pre && <span className="font-[Marcellus] text-[13px] tracking-[0.14em] sm:text-[19px]">{w.pre}</span>}
            <span className="arts-hero__word -mt-1 block pl-[0.6em] font-[Italiana] text-[64px] leading-[0.82] sm:text-[clamp(76px,6.2vw,118px)]">
              {w.line1}
            </span>
            <span className="arts-hero__word block font-[Italiana] text-[74px] leading-[0.86] sm:text-[clamp(84px,6.8vw,128px)]">{w.line2}</span>
            <span className="sr-only"> </span>
            {w.by && <span className="mt-2 font-[Marcellus] text-[11px] tracking-[0.06em] sm:mt-3 sm:text-[18px]">{w.by}</span>}
          </>
        )}
      </h1>

      {hero.tagline && (
        <p className="mx-auto mt-1 font-[Marcellus] text-[21px] uppercase leading-[1.25] tracking-[0.01em] sm:max-w-none sm:text-[clamp(28px,2.3vw,40px)]">
          {/* "|" in the tagline = line break on phones only */}
          {hero.tagline.split('|').map((part, i) => (
            <span key={i}>
              {i > 0 && <br className="sm:hidden" />}
              {i > 0 && <span className="hidden sm:inline"> </span>}
              {part.trim()}
            </span>
          ))}
        </p>
      )}

      {w.markSrc && <img src={assetUrl(w.markSrc)} alt="" aria-hidden="true" className="mt-5 h-12 w-auto sm:hidden" />}

      {hero.script && (
        <p className="arts-hero__script mt-6 font-['Mrs_Saint_Delafield'] text-[64px] leading-[1.05] sm:mt-[clamp(14px,2vw,36px)] sm:text-[clamp(88px,6.8vw,124px)]">
          {hero.script}
        </p>
      )}

      {hero.prices?.length > 0 && (
        <ul className="mt-5 grid w-full max-w-[280px] divide-y divide-white/45 sm:mt-[clamp(20px,2.6vw,44px)] sm:max-w-none sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {hero.prices.map((p) => (
            <li key={p.unit} className="flex flex-col items-center py-3 font-[Poppins] sm:px-4 sm:py-2">
              <span className="text-[10px] sm:text-[clamp(13px,0.85vw,15px)]">
                <strong className="font-semibold">{p.unit}</strong> {p.label}
              </span>
              <span className="arts-hero__price mt-0.5 flex items-center gap-[0.12em] font-[Italiana] text-[34px] leading-none sm:mt-1 sm:text-[clamp(40px,3.2vw,58px)]">
                <DirhamSign className="h-[0.72em] w-[0.72em] translate-y-[0.02em]" />
                <span className="sr-only">AED </span>
                {p.amount}
              </span>
              {p.note && <span className="mt-1 text-[10px] sm:mt-1.5 sm:text-[clamp(13px,0.85vw,15px)]">{p.note}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
