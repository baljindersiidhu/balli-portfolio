import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../../data/site'
import { EASE } from '../../lib/animations'
import { cn } from '../../lib/utils'
import { ArrowSwap } from './Button'

const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || ''
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i

const FIELDS = ['name', 'business', 'industry', 'email', 'website', 'budget', 'message']
const empty = { name: '', business: '', email: '', website: '', industry: '', budget: '', message: '' }
const LABELS = {
  name: 'Your full name',
  business: 'Business name',
  industry: 'Industry',
  email: 'Email address',
  website: 'Current website (optional)',
  budget: 'Estimated budget',
  message: 'What you need',
}

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.business.trim()) e.business = 'Please enter your business name.'
  if (!v.industry) e.industry = 'Please choose your industry.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address doesn’t look right — please check it.'
  if (v.website.trim() && !URL_RE.test(v.website.trim())) e.website = 'Please enter a web address like yourbusiness.com, or leave it blank.'
  if (!v.budget) e.budget = 'Please choose a budget — “Not sure yet” is fine.'
  if (v.message.trim().length < 10) e.message = 'Please tell me a little about what you need (a sentence or two is fine).'
  return e
}

/**
 * The enquiry form, written as a short letter with blanks to fill in.
 * Every blank has a real <label> (visually hidden), errors are linked with
 * aria-describedby and listed underneath, focus jumps to the first problem.
 * Behaviour is unchanged: validation, Formspree, honeypot, loading / success /
 * error states, no duplicate submits, mailto fallback when not configured.
 */
export default function ContactForm() {
  const uid = useId()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error | mailto
  const [serverError, setServerError] = useState('')
  const inFlight = useRef(false)
  const formRef = useRef(null)
  const statusRef = useRef(null)

  useEffect(() => {
    const onChoose = (e) => {
      if (site.contact.budgets.includes(e.detail)) setValues((v) => ({ ...v, budget: e.detail }))
    }
    window.addEventListener('balli:choose-package', onChoose)
    return () => window.removeEventListener('balli:choose-package', onChoose)
  }, [])

  const fid = (k) => `${uid}-${k}`
  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }
  const err = (k) => (touched[k] ? errors[k] : undefined)
  const a11y = (k, optional) => ({
    id: fid(k),
    name: k,
    'aria-invalid': err(k) ? 'true' : undefined,
    'aria-describedby': err(k) ? `${fid(k)}-err` : undefined,
    'aria-required': optional ? undefined : 'true',
    value: values[k],
    onChange: set(k),
    onBlur: blur(k),
  })
  const label = (k) => (
    <label htmlFor={fid(k)} className="sr-only">
      {LABELS[k]}
    </label>
  )

  const mailtoHref = () => {
    const body = [
      `Name: ${values.name}`,
      `Business: ${values.business}`,
      `Email: ${values.email}`,
      values.website && `Website: ${values.website}`,
      `Industry: ${values.industry}`,
      `Budget: ${values.budget}`,
      '',
      values.message,
    ]
      .filter((l) => l !== false && l !== undefined)
      .join('\n')
    return `mailto:${site.email}?subject=${encodeURIComponent(`Free homepage mockup — ${values.business}`)}&body=${encodeURIComponent(body)}`
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (inFlight.current || status === 'success') return
    setTouched(Object.fromEntries(FIELDS.map((k) => [k, true])))
    const v = validate(values)
    setErrors(v)
    const firstInvalid = FIELDS.find((k) => v[k])
    if (firstInvalid) {
      document.getElementById(fid(firstInvalid))?.focus()
      return
    }
    const form = new FormData(formRef.current)
    if (form.get('_gotcha')) return
    if (!ENDPOINT) {
      setStatus('mailto')
      window.location.href = mailtoHref()
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }
    inFlight.current = true
    setStatus('submitting')
    setServerError('')
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: form })
      if (res.ok) {
        setStatus('success')
        setValues(empty)
        setTouched({})
      } else {
        const data = await res.json().catch(() => ({}))
        setServerError(data?.errors?.map((x) => x.message).join(' ') || '')
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      inFlight.current = false
      requestAnimationFrame(() => statusRef.current?.focus())
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="border-t border-ink pt-10 outline-none"
      >
        <p className="meta text-accent-ink">Sent</p>
        <h3 className="serif mt-4 text-[clamp(2.2rem,1.5rem+2.5vw,3.8rem)] leading-[1]">Thank you — your message is on its way.</h3>
        <p className="mt-6 max-w-md text-ink-2">
          I’ll review your details and reply by email. If you don’t see a reply, check your spam folder or write to me at{' '}
          <a className="link text-ink" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </motion.div>
    )
  }

  const submitting = status === 'submitting'
  const errorList = FIELDS.filter((k) => err(k))
  const w = (ch) => ({ width: `min(100%, ${ch}ch)` })

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${uid}-note`}>
      {!ENDPOINT && import.meta.env.DEV && (
        <p className="mb-8 border border-dashed border-accent p-3 font-mono text-[0.75rem] text-ink-2" role="note">
          <strong className="text-accent-ink">Dev notice:</strong> form not connected — set{' '}
          <code className="[overflow-wrap:anywhere]">VITE_FORMSPREE_ENDPOINT</code> in .env. Until then, submitting opens the visitor’s email app with
          their details filled in.
        </p>
      )}

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="_subject" value={`Free mockup request — ${values.business || 'new enquiry'}`} />

      <div className="serif text-[clamp(1.45rem,1.05rem+1.45vw,2.35rem)] leading-[1.75] text-ink">
        <p>
          Hi Balli, my name is {label('name')}
          <input {...a11y('name')} autoComplete="name" placeholder="your name" className="blank" style={w(13)} /> and I run{' '}
          {label('business')}
          <input {...a11y('business')} autoComplete="organization" placeholder="business name" className="blank" style={w(15)} />, a{' '}
          {label('industry')}
          <select {...a11y('industry')} className={cn('blank', !values.industry && 'text-muted')} style={w(16)}>
            <option value="" disabled>
              choose industry
            </option>
            {site.contact.industries.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>{' '}
          business.
        </p>
        <p className="mt-2">
          You can reach me at {label('email')}
          <input {...a11y('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@business.com" className="blank" style={w(19)} />.
          Our current website is {label('website')}
          <input {...a11y('website', true)} type="text" inputMode="url" autoComplete="url" placeholder="optional" className="blank" style={w(15)} />,
          and for budget we’re thinking {label('budget')}
          <select {...a11y('budget')} className={cn('blank', !values.budget && 'text-muted')} style={w(22)}>
            <option value="" disabled>
              choose one
            </option>
            {site.contact.budgets.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          .
        </p>
        <p className="mt-2">Here’s what we need:</p>
        {label('message')}
        <textarea
          {...a11y('message')}
          rows={3}
          className="blank !font-sans !text-[1.05rem] !leading-relaxed"
          placeholder="e.g. We’re a roofing company in Melbourne and need a site that gets more quote requests…"
        />
      </div>

      <AnimatePresence initial={false}>
        {errorList.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 overflow-hidden border-l-2 border-accent pl-4 text-[0.92rem]"
          >
            {errorList.map((k) => (
              <li key={k} id={`${fid(k)}-err`} className="py-0.5 text-accent-ink">
                <a href={`#${fid(k)}`} onClick={(e) => (e.preventDefault(), document.getElementById(fid(k))?.focus())} className="underline">
                  {LABELS[k].replace(' (optional)', '')}
                </a>
                : {errors[k]}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      <div className="mt-10 flex flex-col gap-5 border-t border-ink pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${uid}-note`} className="meta max-w-xs">
          All blanks are required except your website. No payment needed — your details are only used to reply to you.
        </p>
        <button type="submit" disabled={submitting} aria-disabled={submitting} className="btn w-full disabled:cursor-wait sm:w-auto sm:min-w-[20rem]">
          <span>{submitting ? 'Sending…' : 'Get your free homepage mockup'}</span>
          {!submitting && <ArrowSwap />}
        </button>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="outline-none">
        {status === 'error' && (
          <div role="alert" className="mt-6 border-l-2 border-accent pl-4 text-[0.95rem] text-ink">
            Sorry — your message couldn’t be sent{serverError ? ` (${serverError})` : ''}. Please try again, or email me directly at{' '}
            <a className="link" href={mailtoHref()}>
              {site.email}
            </a>
            .
          </div>
        )}
        {status === 'mailto' && (
          <p className="mt-6 border-l-2 border-ink pl-4 text-[0.95rem] text-ink-2">
            Your email app should have opened with your message ready to send. If it didn’t,{' '}
            <a className="link text-ink" href={mailtoHref()}>
              click here
            </a>{' '}
            or write to {site.email}.
          </p>
        )}
      </div>
    </form>
  )
}
