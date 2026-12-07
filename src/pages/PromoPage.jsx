import PromoHero from '../components/promo/PromoHero'
import PromoRegisterForm from '../components/promo/PromoRegisterForm'
import BrushStroke from '../components/promo/BrushStroke'
import assetUrl from '../utils/assetUrl'

const YEAR = new Date().getFullYear()

/**
 * Two-section promo landing page (config.layout === 'promo'): hero + registration form.
 * Used by /the-arts-district. Other project pages keep using LandingPage.
 */
export default function PromoPage({ config }) {
  const { hero, register, footer = {} } = config
  return (
    <div className="promo min-h-screen bg-white font-sans text-[#111]">
      <main id="main">
        <PromoHero hero={hero} brand={footer.brand || 'Offplan Sale'} />

        <section
          id="register"
          className="promo-register relative isolate scroll-mt-4 overflow-hidden bg-[#0a0a0a] px-5 py-14 text-white sm:px-8 sm:py-24"
          aria-labelledby="register-title"
        >
          {/* Decoration (desktop/tablet): dark angled panels + painted strokes in the bottom corners */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden xl:block">
            <span className="promo-register__panel left-0 top-0 h-[42%] w-[23%] [clip-path:polygon(0_45%,100%_0,100%_100%,0_100%)]" />
            <span className="promo-register__panel left-[4.6%] top-[40%] h-[23%] w-[18.5%] [clip-path:polygon(0_0,100%_0,100%_100%,25%_100%)]" />
            <span className="promo-register__panel bottom-0 left-[4%] h-[24%] w-[11%] [clip-path:polygon(0_45%,50%_0,100%_100%,0_100%)]" />
            <span className="promo-register__panel right-0 top-0 h-[37%] w-[18%] [clip-path:polygon(0_0,60%_0,100%_70%,40%_100%)]" />
            <span className="promo-register__panel right-[5.6%] top-[46%] h-[23%] w-[18.5%] [clip-path:polygon(0_0,75%_0,100%_100%,0_100%)]" />
            <span className="promo-register__panel bottom-0 right-[2%] h-[26%] w-[24%] [clip-path:polygon(0_40%,90%_0,100%_100%,0_100%)]" />
            <BrushStroke color="#F26A21" seed={6} className="absolute -bottom-[3%] -left-[4%] h-[150px] w-[320px] -rotate-[64deg] opacity-95" />
            <BrushStroke color="#C61F1F" seed={12} className="absolute -bottom-[2%] -right-[5%] h-[130px] w-[300px] -rotate-[50deg] opacity-95" />
          </div>

          <div className="mx-auto max-w-[875px] md:text-center">
            <h2 id="register-title" className="font-display text-[23px] font-normal uppercase leading-[1.25] tracking-[0.07em] sm:tracking-[0.08em] sm:text-[clamp(30px,2.15vw,42px)] md:-mx-[20%] md:whitespace-nowrap">
              {register.title}
            </h2>
            {register.subtitle && (
              <p className="mt-4 text-[17px] font-medium leading-[1.55] text-white sm:mx-auto sm:mt-6 sm:max-w-[720px] sm:text-[clamp(18px,1.3vw,24px)]">
                {register.subtitle}
              </p>
            )}
          </div>
          <div className="mt-9 sm:mt-14">
            <PromoRegisterForm config={register} project={config.slug} />
          </div>
        </section>
      </main>

      <footer className="bg-black px-5 pb-10 pt-10 text-center text-white sm:px-8 sm:pb-11 sm:pt-11">
        {footer.logoSrc ? (
          <img
            src={assetUrl(footer.logoSrc)}
            alt={footer.logoAlt || ''}
            width="160"
            height="30"
            loading="lazy"
            className="mx-auto h-auto w-[150px] sm:w-[160px] [filter:brightness(0)_invert(1)]"
          />
        ) : (
          <p className="font-display text-sm font-semibold tracking-[0.04em]">{footer.brand || 'Offplan Sale'}</p>
        )}
        {footer.links?.some((l) => l.href) && (
          <nav aria-label="Legal" className="mt-8 text-[17px] sm:mt-9 sm:text-[20px]">
            {footer.links
              .filter((l) => l.href)
              .map((l, i) => (
                <span key={l.label}>
                  {i > 0 && <span className="mx-2.5" aria-hidden="true">|</span>}
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#F0954F]">
                    {l.label}
                  </a>
                </span>
              ))}
          </nav>
        )}
        <p className={`${footer.links?.some((l) => l.href) ? 'mt-1.5' : 'mt-8 sm:mt-9'} text-[15px] sm:text-[16px]`}>
          Copyright © {YEAR} {footer.copyrightName || footer.brand || 'Offplan Sale'}
        </p>
        {footer.disclaimer && <p className="mx-auto mt-5 max-w-3xl text-[11px] leading-relaxed text-white/45">{footer.disclaimer}</p>}
      </footer>
    </div>
  )
}
