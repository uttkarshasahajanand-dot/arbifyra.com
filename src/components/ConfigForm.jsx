import { useId } from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'
import useForm from '../hooks/useForm'
import { brand } from '../brand'

const ErrorText = ({ id, children }) =>
  children ? (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-sm text-[#9b2c2c]">
      <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  ) : null

const Label = ({ htmlFor, field }) => (
  <label htmlFor={htmlFor} className="mb-2 block text-[0.7rem] font-medium uppercase tracking-nav text-ink">
    {field.label}
    {field.required ? <span className="text-gold-deep" aria-hidden="true"> *</span> : <span className="ml-1 normal-case tracking-normal text-ink-mute">(optional)</span>}
  </label>
)

function Field({ field, value, error, setValue, blurValidate, uid }) {
  const id = `field-${field.name}`
  const errId = `${uid}-${field.name}-err`
  const hintId = `${uid}-${field.name}-hint`
  const describedBy = [error ? errId : null, field.hint ? hintId : null].filter(Boolean).join(' ') || undefined
  const common = {
    id,
    name: field.name,
    'aria-invalid': error ? 'true' : 'false',
    'aria-describedby': describedBy,
    'aria-required': field.required ? 'true' : undefined,
    onBlur: () => blurValidate(field),
  }

  let control
  if (field.type === 'select') {
    control = (
      <select {...common} value={value} onChange={(e) => setValue(field.name, e.target.value)} className="field-input">
        <option value="">{field.selectLabel || 'Select an option'}</option>
        {field.options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    )
  } else if (field.type === 'textarea') {
    control = (
      <>
        <textarea {...common} rows={field.rows || 5} value={value} placeholder={field.placeholder} maxLength={field.maxLength} onChange={(e) => setValue(field.name, e.target.value)} className="field-input resize-y" />
        {field.maxLength ? <p className="mt-1 text-right text-xs text-ink-mute" aria-hidden="true">{value.length}/{field.maxLength}</p> : null}
      </>
    )
  } else if (field.type === 'file') {
    control = (
      <div className={`flex flex-wrap items-center justify-between gap-4 border border-dashed bg-paper p-4 ${error ? 'border-[#9b2c2c]' : 'border-rule'}`}>
        <div className="min-w-0 text-sm text-ink-soft">
          <p className="break-all text-ink">{value ? value.name : field.dropText || 'Choose file'}</p>
          {field.acceptedText ? <p className="mt-1 text-xs text-ink-mute">{field.acceptedText}</p> : null}
        </div>
        <label className="btn-outline cursor-pointer !px-5 !py-2.5">
          {field.browseText || 'Browse'}
          <input {...common} type="file" accept={field.accept} onChange={(e) => setValue(field.name, e.target.files?.[0] || null)} className="sr-only" />
        </label>
      </div>
    )
  } else if (field.type === 'checks' || field.type === 'radio') {
    const isChecks = field.type === 'checks'
    return (
      <fieldset aria-describedby={describedBy} aria-invalid={error ? 'true' : 'false'} id={id} tabIndex={-1} className="min-w-0">
        <legend className="mb-3 text-[0.7rem] font-medium uppercase tracking-nav text-ink">
          {field.label}
          {field.required ? <span className="text-gold-deep" aria-hidden="true"> *</span> : <span className="ml-1 normal-case tracking-normal text-ink-mute">(optional)</span>}
        </legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {field.options.map((o) => {
            const checked = isChecks ? value.includes(o) : value === o
            return (
              <label key={o} className="flex cursor-pointer items-center gap-2.5 text-[0.95rem] text-ink-soft">
                <input
                  type={isChecks ? 'checkbox' : 'radio'}
                  name={field.name}
                  value={o}
                  checked={checked}
                  onChange={() => {
                    if (isChecks) setValue(field.name, checked ? value.filter((x) => x !== o) : [...value, o])
                    else setValue(field.name, o)
                  }}
                  className="h-4 w-4 accent-emerald"
                />
                {o}
              </label>
            )
          })}
        </div>
        {field.hint ? <p id={hintId} className="mt-2 text-sm text-ink-mute">{field.hint}</p> : null}
        <ErrorText id={errId}>{error}</ErrorText>
      </fieldset>
    )
  } else {
    control = (
      <input
        {...common}
        type={field.type === 'url' ? 'text' : field.type}
        inputMode={field.type === 'url' ? 'url' : field.type === 'tel' ? 'tel' : undefined}
        autoComplete={field.autoComplete}
        value={value}
        placeholder={field.placeholder}
        onChange={(e) => setValue(field.name, e.target.value)}
        className="field-input"
      />
    )
  }

  return (
    <div>
      <Label htmlFor={id} field={field} />
      {control}
      {field.hint ? <p id={hintId} className="mt-1.5 text-sm text-ink-mute">{field.hint}</p> : null}
      <ErrorText id={errId}>{error}</ErrorText>
    </div>
  )
}

const display = (v) => (Array.isArray(v) ? v.join(', ') : v && v.name ? v.name : v)

export default function ConfigForm({ fields, submitLabel = 'Submit', successTitle = 'Your entries look complete', initial, actions, intro }) {
  const uid = useId().replace(/:/g, '')
  const { values, errors, submitted, setValue, blurValidate, handleSubmit, reset } = useForm(fields, initial)
  const errorCount = Object.values(errors).filter(Boolean).length

  if (submitted) {
    return (
      <div role="status" className="border border-rule bg-paper p-6 sm:p-9">
        <CheckCircle2 className="text-emerald" size={30} aria-hidden="true" />
        <h2 className="display-md mt-4">{successTitle}</h2>
        <p className="mt-3 border-l-2 border-gold pl-4 text-[0.98rem] leading-relaxed text-ink-soft">
          <strong className="font-medium text-ink">Demo only.</strong> This form validates in your browser and does not send your details anywhere. To reach us, please write to{' '}
          <a href={`mailto:${brand.email}`} className="underline decoration-gold underline-offset-4">{brand.email}</a>.
        </p>
        <dl className="mt-6 divide-y divide-rule border-y border-rule text-sm">
          {fields.filter((f) => !isEmptyVal(values[f.name])).map((f) => (
            <div key={f.name} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
              <dt className="text-[0.7rem] font-medium uppercase tracking-nav text-ink-mute">{f.label}</dt>
              <dd className="break-words text-ink">{display(values[f.name])}</dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={reset} className="btn-outline mt-7">Clear and start again</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-rule bg-paper p-6 sm:p-9">
      <div aria-live="polite" className={errorCount ? 'mb-6 flex items-start gap-2 border border-[#9b2c2c]/40 bg-[#9b2c2c]/5 p-3 text-sm text-[#7a2020]' : 'sr-only'}>
        {errorCount ? (
          <>
            <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>Please review {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} below.</span>
          </>
        ) : null}
      </div>
      {intro ? <p className="mb-6 leading-relaxed text-ink-soft">{intro}</p> : null}
      <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
            <Field field={f} value={values[f.name]} error={errors[f.name]} setValue={setValue} blurValidate={blurValidate} uid={uid} />
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-solid">{submitLabel}</button>
          {actions}
        </div>
        <p className="max-w-xs text-xs leading-relaxed text-ink-mute">
          Demo form: it checks your entries in this browser and does not send them anywhere.
        </p>
      </div>
    </form>
  )
}

function isEmptyVal(v) {
  return Array.isArray(v) ? v.length === 0 : v === '' || v == null
}
