import PromoHero from '../components/promo/PromoHero'
import PromoRegisterForm from '../components/promo/PromoRegisterForm'
import BrushStroke from '../components/promo/BrushStroke'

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

        <section id="register" className="scroll-mt-4 bg-white px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="register-title">
          <div className="mx-auto max-w-[760px] text-center">
            <h2 id="register-title" className="font-display text-[30px] font-semibold leading-tight tracking-[-0.01em] sm:text-[44px]">
              {register.title}
            </h2>
            {/* Painted accent under the heading */}
            <div aria-hidden="true" className="relative mx-auto mt-3 h-5 w-[220px] sm:h-6 sm:w-[300px]">
              <BrushStroke color="#F26A21" seed={5} className="absolute left-0 top-0 h-full w-[72%] -rotate-[1.5deg]" />
              <BrushStroke color="#D62828" seed={11} className="absolute right-0 top-[38%] h-[70%] w-[46%] rotate-[1deg] opacity-90" />
            </div>
            {register.subtitle && <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#111]/65 sm:text-base">{register.subtitle}</p>}
          </div>
          <div className="mt-10 sm:mt-12">
            <PromoRegisterForm config={register} project={config.slug} />
          </div>
        </section>
      </main>

      <footer className="bg-[#0b0b0c] px-5 py-8 text-center text-white/55 sm:px-8">
        <p className="font-display text-sm font-semibold tracking-[0.04em] text-white">{footer.brand || 'Offplan Sale'}</p>
        {footer.disclaimer && <p className="mx-auto mt-3 max-w-3xl text-[11px] leading-relaxed">{footer.disclaimer}</p>}
        <p className="mt-3 text-[11px]">© {YEAR} {footer.brand || 'Offplan Sale'}. All rights reserved.</p>
      </footer>
    </div>
  )
}
