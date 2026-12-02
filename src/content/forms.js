// Form field definitions built from the original-content data (original.js). Labels, placeholders and options
// are read from that data, never retyped. All forms are frontend-only demonstrations: they validate in the
// browser and send nothing.
import { O } from './original'

const clean = (t) => t.replace(/ \*$/, '')

/* ---------- contact ---------- */
const cf = O.contact.fields
export const contactFields = [
  { name: 'name', label: cf.name.label, type: 'text', required: true, autoComplete: 'name', placeholder: cf.name.placeholder },
  { name: 'email', label: cf.email.label, type: 'email', required: true, autoComplete: 'email', placeholder: cf.email.placeholder },
  { name: 'phone', label: cf.phone.label, type: 'tel', required: false, autoComplete: 'tel', placeholder: cf.phone.placeholder },
  { name: 'company', label: cf.company.label, type: 'text', required: false, autoComplete: 'organization', placeholder: cf.company.placeholder },
  { name: 'service', label: cf.service.label, type: 'select', required: false, selectLabel: cf.service.placeholder, options: O.contact.services },
  { name: 'message', label: cf.message.label, type: 'textarea', required: true, maxLength: 2000, full: true, placeholder: cf.message.placeholder },
]

/* ---------- career application ---------- */
const af = O.apply.fields
export const applyFields = [
  { name: 'position', label: af.position, type: 'select', required: true, selectLabel: af.selectPosition, options: O.apply.positions },
  { name: 'experience', label: af.experience, type: 'number', required: true, placeholder: af.experiencePh },
  { name: 'name', label: af.name, type: 'text', required: true, autoComplete: 'name', placeholder: af.namePh },
  { name: 'email', label: af.email, type: 'email', required: true, autoComplete: 'email', placeholder: af.emailPh },
  { name: 'phone', label: af.phone, type: 'tel', required: true, autoComplete: 'tel', placeholder: af.phonePh },
  { name: 'currentlyWorking', label: af.working, type: 'radio', required: true, options: [af.no, af.yes] },
  { name: 'currentCompany', label: af.company, type: 'text', required: false, requiredIf: { name: 'currentlyWorking', value: af.yes }, placeholder: af.companyPh },
  { name: 'currentSalary', label: af.current, type: 'number', required: true, placeholder: af.currentPh },
  { name: 'expectedSalary', label: af.expected, type: 'number', required: true, placeholder: af.expectedPh },
  { name: 'noticePeriod', label: af.notice, type: 'text', required: false, placeholder: af.noticePh },
  { name: 'resume', label: af.resume, type: 'file', required: true, accept: '.pdf,.doc,.docx', maxMb: 5, full: true, dropText: af.drop, acceptedText: af.accepted, browseText: af.browse },
  { name: 'message', label: af.cover, type: 'textarea', required: false, maxLength: 2000, full: true, placeholder: af.coverPh },
]

/* ---------- career quick apply (modal on the Career page) ---------- */
const mf = O.career.modalFields
export const quickApplyFields = [
  { name: 'position', label: mf.position, type: 'select', required: true, selectLabel: af.selectPosition, options: O.apply.positions },
  { name: 'name', label: mf.name, type: 'text', required: true, autoComplete: 'name', placeholder: mf.namePh },
  { name: 'email', label: mf.email, type: 'email', required: true, autoComplete: 'email', placeholder: mf.emailPh },
  { name: 'phone', label: mf.phone, type: 'tel', required: true, autoComplete: 'tel', placeholder: mf.phonePh },
  { name: 'message', label: mf.message, type: 'textarea', required: true, maxLength: 2000, full: true, rows: 4, placeholder: mf.messagePh },
]

/* ---------- quote pages ---------- */
export const quoteSwitcher = [
  { key: 'general', to: '/quote', label: 'Request a Growth Quote' },
  { key: 'search', to: '/searcharbitragesquote', label: 'Search Arbitrage' },
  { key: 'social', to: '/socialmediamarketingquote', label: 'Social Media Marketing' },
  { key: 'monetisation', to: '/monetisationquote', label: 'Monetisation' },
]

// Convert the original quote field list into form-engine fields.
const convert = (list) =>
  list.map((f) => {
    const type = f.select ? 'select' : f.textarea ? 'textarea' : f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text'
    const base = { name: f.name, label: clean(f.label), type, required: !!f.required }
    if (f.select) return { ...base, selectLabel: f.select, options: f.options }
    if (f.textarea) return { ...base, maxLength: 2000, full: true, placeholder: f.placeholder }
    return { ...base, placeholder: f.placeholder, ...(f.name === 'name' ? { autoComplete: 'name' } : {}), ...(f.type === 'email' ? { autoComplete: 'email' } : {}) }
  })

const g = O.quoteGeneral
const generalFields = [
  { name: 'name', label: g.namePh, type: 'text', required: true, autoComplete: 'name', placeholder: g.namePh },
  { name: 'email', label: g.emailPh, type: 'email', required: true, autoComplete: 'email', placeholder: g.emailPh },
  { name: 'website', label: g.websitePh, type: 'url', required: false, placeholder: g.websitePh },
  { name: 'monthlyBudget', label: g.budgetLabel, type: 'select', required: false, selectLabel: g.budgetLabel, options: g.budgetOptions },
  { name: 'goals', label: g.goalPh, type: 'text', required: false, full: true, placeholder: g.goalPh },
  { name: 'channels', label: g.channelsLabel, type: 'checks', required: false, full: true, options: g.channels },
  { name: 'message', label: g.messagePh, type: 'textarea', required: false, maxLength: 2000, full: true, placeholder: g.messagePh },
]

const platform = (q) => ({
  badge: q.badge,
  title: q.title,
  lead: q.lead,
  partnersTitle: q.partnersTitle,
  partnersLead: q.partnersLead,
  featuresLabel: q.featuresLabel,
  benefitsLabel: q.benefitsLabel,
  statsLabel: q.statsLabel,
  partners: q.partners,
  stats: q.stats,
  frameworkTitle: q.frameworkTitle,
  frameworkLead: q.frameworkLead,
  strategies: q.strategies,
  formTitle: q.formTitle,
  formLead: q.formLead,
  fields: convert(q.fields),
  submit: q.submit,
  note: q.note,
  whyTitle: q.whyTitle,
  whyLead: q.whyLead,
  why: q.why,
  cta: q.cta,
})

export const quoteForms = {
  general: {
    title: g.title,
    lead: g.lead,
    includesTitle: g.includesTitle,
    includes: g.includes,
    fields: generalFields,
    submit: g.submit,
    note: g.note,
  },
  search: platform(O.quoteSearch),
  social: platform(O.quoteSocial),
  monetisation: platform(O.quoteMonetisation),
}
