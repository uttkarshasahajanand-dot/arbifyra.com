import { useCallback, useState } from 'react'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const isValidUrl = (value) => {
  try {
    const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`
    const url = new URL(withProtocol)
    return /\.[a-z]{2,}$/i.test(url.hostname)
  } catch {
    return false
  }
}

export const isValidPhone = (value) => {
  const digits = value.replace(/\D/g, '')
  return /^[+()\d\s.-]+$/.test(value) && digits.length >= 7 && digits.length <= 15
}

const isEmpty = (v) => (Array.isArray(v) ? v.length === 0 : v === '' || v == null || v === false)

// Validate a single field definition against a value. Returns an error string or ''.
export const validateField = (field, value) => {
  const label = field.label
  if (field.required && (isEmpty(value) || (typeof value === 'string' && !value.trim()))) {
    return field.type === 'select' || field.type === 'radio' || field.type === 'checks'
      ? `Please choose an option for "${label}".`
      : `${label} is required.`
  }
  if (isEmpty(value) || (typeof value === 'string' && !value.trim())) return ''
  if (field.type === 'email' && !EMAIL_RE.test(value.trim())) return 'Enter a valid email address, for example name@company.com.'
  if (field.type === 'tel' && !isValidPhone(value.trim())) return 'Enter a valid phone number using digits, spaces, + or dashes.'
  if (field.type === 'number' && (Number.isNaN(Number(value)) || Number(value) < 0)) return `${label}: enter a valid number.`
  if (field.type === 'url' && !isValidUrl(value.trim())) return 'Enter a valid website address, for example example.com.'
  if (field.minLength && value.trim().length < field.minLength) return `${label} should be at least ${field.minLength} characters.`
  if (field.maxLength && value.length > field.maxLength) return `${label} should be no more than ${field.maxLength} characters.`
  if (field.type === 'file' && value) {
    const maxMb = field.maxMb || 5
    if (value.size > maxMb * 1024 * 1024) return `File is too large. The maximum is ${maxMb}MB.`
    const okExt = (field.accept || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
    if (okExt.length && !okExt.some((ext) => value.name.toLowerCase().endsWith(ext))) return `Allowed file types: ${okExt.join(', ')}.`
  }
  return ''
}

export default function useForm(fields, initial = {}) {
  const build = () =>
    fields.reduce((acc, f) => {
      acc[f.name] = initial[f.name] ?? (f.type === 'checks' ? [] : f.type === 'file' ? null : '')
      return acc
    }, {})

  const [values, setValues] = useState(build)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const setValue = useCallback(
    (name, value) => {
      setValues((v) => ({ ...v, [name]: value }))
      setErrors((e) => (e[name] ? { ...e, [name]: '' } : e))
    },
    [],
  )

  // A field can be required only when another field has a given value (e.g. current company when currently working).
  const resolve = (f) => (f.requiredIf && values[f.requiredIf.name] === f.requiredIf.value ? { ...f, required: true } : f)

  const blurValidate = (field) => {
    setErrors((e) => ({ ...e, [field.name]: validateField(resolve(field), values[field.name]) }))
  }

  const validateAll = () => {
    const next = {}
    fields.forEach((f) => {
      const msg = validateField(resolve(f), values[f.name])
      if (msg) next[f.name] = msg
    })
    setErrors(next)
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validateAll()
    const firstKey = Object.keys(found)[0]
    if (firstKey) {
      const el = document.getElementById(`field-${firstKey}`)
      if (el) el.focus()
      return
    }
    setSubmitted(true)
  }

  const reset = () => {
    setValues(build())
    setErrors({})
    setSubmitted(false)
  }

  return { values, errors, submitted, setValue, blurValidate, handleSubmit, reset }
}
