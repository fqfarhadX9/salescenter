import { lazy, Suspense, useId } from 'react'
import { ArrowRight, ChevronDown, CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import useLeadForm from '../../hooks/useLeadForm'

const PhoneNumberInput = lazy(() => import('../forms/PhoneNumberInput'))

const fieldClass = (error) =>
  `h-14 w-full rounded-[6px] border bg-white px-4 text-[15px] text-[#111] placeholder:text-[#111]/40 transition-[border-color,box-shadow] duration-200 focus:outline-none ${
    error
      ? 'border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.18)]'
      : 'border-[#111]/15 hover:border-[#111]/35 focus:border-[#111] focus:shadow-[0_0_0_3px_rgba(242,106,33,0.18)]'
  }`

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#111]/70">
        {label} <span className="text-[#E2531B]">*</span>
      </label>
      <div className="relative">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
          <CircleAlert aria-hidden="true" className="h-3.5 w-3.5 flex-none" />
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
        <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-[#F26A21]/10 text-[#E2531B]">
          <CircleCheck className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-semibold text-[#111]">{config.successTitle}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#111]/65">{config.successMessage}</p>
        <button type="button" onClick={reset} className="mt-6 text-sm font-semibold text-[#E2531B] underline-offset-4 hover:underline">
          Register another enquiry
        </button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-label="Register your interest" aria-busy={submitting} className="mx-auto max-w-[760px]">
      <fieldset disabled={submitting} className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field id={ids.name} label="Name" error={errors.name}>
          <input type="text" autoComplete="name" placeholder="Your full name" value={values.name} className={fieldClass(errors.name)} {...a11y('name')} />
        </Field>
        <Field id={ids.email} label="Email" error={errors.email}>
          <input type="email" autoComplete="email" inputMode="email" placeholder="name@example.com" value={values.email} className={fieldClass(errors.email)} {...a11y('email')} />
        </Field>
        <Field id={ids.phone} label="Phone Number" error={errors.phone}>
          <Suspense fallback={<div className={`${fieldClass(errors.phone)} flex items-center text-[#111]/40`}>+971 Phone number</div>}>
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
              placeholder="Phone number"
              className={`promo-phone flex h-14 w-full items-stretch rounded-[6px] border bg-white transition-[border-color,box-shadow] duration-200 ${
                errors.phone
                  ? 'border-red-500 focus-within:shadow-[0_0_0_3px_rgba(239,68,68,0.18)]'
                  : 'border-[#111]/15 hover:border-[#111]/35 focus-within:border-[#111] focus-within:shadow-[0_0_0_3px_rgba(242,106,33,0.18)]'
              }`}
            />
          </Suspense>
        </Field>
        <Field id={ids.unitType} label="Unit Type" error={errors.unitType}>
          <select
            value={values.unitType}
            className={`${fieldClass(errors.unitType)} cursor-pointer appearance-none pr-11 ${values.unitType ? '' : 'text-[#111]/40'}`}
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
          <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#111]/55" />
        </Field>
      </fieldset>

      {status === 'error' && submitError && (
        <p role="alert" className="mt-5 flex items-start gap-2 rounded-[6px] bg-red-50 px-3.5 py-3 text-sm text-red-700">
          <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none" />
          {submitError}
        </p>
      )}

      {config.consentText && <p className="mt-6 text-center text-xs text-[#111]/55">{config.consentText}</p>}

      <div className="mt-6 flex justify-center">
        <button
          type="submit"
          disabled={submitting}
          className="promo-btn promo-btn--dark group inline-flex h-14 w-full items-center justify-center gap-3 whitespace-nowrap rounded-full px-8 font-display text-[12px] font-semibold uppercase tracking-[0.14em] sm:px-12 sm:tracking-[0.2em] disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:min-w-[320px] sm:text-sm"
        >
          {submitting ? (
            <>
              <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
              Submitting…
            </>
          ) : (
            <>
              {config.submitLabel}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
