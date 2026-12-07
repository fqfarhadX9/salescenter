import { lazy, Suspense, useId } from 'react'
import { ChevronDown, CircleCheck, LoaderCircle } from 'lucide-react'
import useLeadForm from '../../hooks/useLeadForm'

const PhoneNumberInput = lazy(() => import('../forms/PhoneNumberInput'))

// White fields on the black section, square-ish corners (matches the supplied mockup)
const fieldClass = (error) =>
  `h-[52px] w-full rounded-[4px] border bg-white px-4 text-[16px] text-[#111] placeholder:text-[#6b7280] transition-[border-color,box-shadow] duration-200 focus:outline-none sm:h-[60px] sm:px-5 sm:text-[18px] ${
    error ? 'border-[#FF4D1A] shadow-[0_0_0_1px_#FF4D1A]' : 'border-transparent focus:shadow-[0_0_0_3px_rgba(242,106,33,0.55)]'
  }`

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2.5 block text-[14px] font-bold text-white sm:mb-3 sm:text-[17px]">
        {label}
      </label>
      <div className="relative">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[12px] text-[#FF4D1A] sm:text-[14px]">
          {error}
        </p>
      )}
    </div>
  )
}

/** Registration form for promo pages: Name, Email, Phone (with country code), Unit Type. */
export default function PromoRegisterForm({ config, project }) {
  const uid = useId()
  const { values, errors, status, submitError, onChange, onBlur, onSubmit, reset } = useLeadForm({
    source: `${project}-register`,
    project,
    selectField: 'unitType',
  })
  const ids = { name: `${uid}-name`, email: `${uid}-email`, phone: `${uid}-phone`, unitType: `${uid}-unit` }
  const a11y = (key) => ({
    id: ids[key],
    name: key,
    required: true,
    'aria-invalid': errors[key] ? 'true' : 'false',
    'aria-describedby': errors[key] ? `${ids[key]}-error` : undefined,
    onChange,
    onBlur,
  })
  const submitting = status === 'submitting'

  if (status === 'success') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center py-10 text-center animate-fade-in" role="status" aria-live="polite">
        <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-[#F26A21]/15 text-[#F0954F]">
          <CircleCheck className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-normal uppercase tracking-[0.06em] text-white">{config.successTitle}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-white/75">{config.successMessage}</p>
        <button type="button" onClick={reset} className="mt-6 text-sm font-semibold text-[#F0954F] underline underline-offset-4 hover:text-white">
          Register another enquiry
        </button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Register your interest" aria-busy={submitting} className="mx-auto max-w-[875px]">
      <fieldset disabled={submitting} className="grid gap-y-5 sm:gap-y-7">
        <Field id={ids.name} label="Name" error={errors.name}>
          <input type="text" autoComplete="name" placeholder="Name" value={values.name} className={fieldClass(errors.name)} {...a11y('name')} />
        </Field>
        <Field id={ids.email} label="Email" error={errors.email}>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={values.email}
            className={fieldClass(errors.email)}
            {...a11y('email')}
          />
        </Field>
        <Field id={ids.phone} label="Phone number" error={errors.phone}>
          <Suspense fallback={<div className={`${fieldClass(errors.phone)} flex items-center text-[#6b7280]`}>+971 Mobile</div>}>
            <PhoneNumberInput
              id={ids.phone}
              value={values.phone}
              defaultCountry={values.phoneCountry || undefined}
              error={errors.phone}
              onChange={(value) => onChange({ target: { name: 'phone', value: value || '' } })}
              onCountryChange={(country) => onChange({ target: { name: 'phoneCountry', value: country || '' } })}
              onBlur={onBlur}
              aria-invalid={errors.phone ? 'true' : 'false'}
              aria-describedby={errors.phone ? `${ids.phone}-error` : undefined}
              placeholder="Mobile"
              className={`promo-phone flex h-[52px] w-full items-stretch rounded-[4px] border bg-white transition-[border-color,box-shadow] duration-200 sm:h-[60px] ${
                errors.phone ? 'border-[#FF4D1A] shadow-[0_0_0_1px_#FF4D1A]' : 'border-transparent focus-within:shadow-[0_0_0_3px_rgba(242,106,33,0.55)]'
              }`}
            />
          </Suspense>
        </Field>
        <Field id={ids.unitType} label="Unit Type" error={errors.unitType}>
          <select
            value={values.unitType}
            className={`${fieldClass(errors.unitType)} cursor-pointer appearance-none pr-11 ${values.unitType ? '' : '!text-[#6b7280]'}`}
            {...a11y('unitType')}
          >
            <option value="" disabled>
              {config.unitTypePlaceholder || 'Select Unit Type'}
            </option>
            {config.unitTypeOptions.map((t) => (
              <option key={t} value={t} className="text-[#111]">
                {t}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111]/70" />
        </Field>
      </fieldset>

      {config.consentText && <p className="mt-7 text-[12px] text-white sm:mt-10 sm:text-[17px]">{config.consentText}</p>}

      {status === 'error' && submitError && (
        <p role="alert" className="mt-5 rounded-[4px] border border-[#FF4D1A]/60 bg-[#FF4D1A]/10 px-4 py-3 text-sm text-[#FFB39B]">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="promo-copper-btn mt-7 inline-flex h-[52px] w-full items-center justify-center gap-3 rounded-[4px] font-display text-[16px] font-semibold uppercase tracking-[0.12em] text-white disabled:cursor-wait disabled:opacity-85 sm:mt-10 sm:h-[60px] sm:text-[22px] sm:tracking-[0.14em]"
      >
        {submitting ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
            Submitting…
          </>
        ) : (
          config.submitLabel
        )}
      </button>
    </form>
  )
}
