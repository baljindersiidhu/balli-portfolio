import { Banner } from '@astryxdesign/core/Banner'
import { Button } from '@astryxdesign/core/Button'
import { Card } from '@astryxdesign/core/Card'
import { Grid } from '@astryxdesign/core/Grid'
import { Link } from '@astryxdesign/core/Link'
import { Selector } from '@astryxdesign/core/Selector'
import { Text } from '@astryxdesign/core/Text'
import { TextArea } from '@astryxdesign/core/TextArea'
import { TextInput } from '@astryxdesign/core/TextInput'
import { VStack } from '@astryxdesign/core/VStack'
import { useEffect, useRef, useState } from 'react'
import { site } from '../../data/site'

const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || ''
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_RE = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i
const FIELDS = ['name', 'business', 'email', 'website', 'industry', 'budget', 'message']
const empty = { name: '', business: '', email: '', website: '', industry: '', budget: '', message: '' }

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.business.trim()) e.business = 'Please enter your business name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'That email address doesn’t look right — please check it.'
  if (v.website.trim() && !URL_RE.test(v.website.trim())) e.website = 'Please enter a web address like yourbusiness.com, or leave it blank.'
  if (!v.industry) e.industry = 'Please choose your industry.'
  if (!v.budget) e.budget = 'Please choose a budget — “Not sure yet” is fine.'
  if (v.message.trim().length < 10) e.message = 'Please tell me a little about what you need (a sentence or two is fine).'
  return e
}

/**
 * Enquiry form built from Astryx inputs. Same behaviour as before: inline
 * validation, focus on the first problem, Formspree submit with honeypot,
 * loading / success / error states, no duplicate submits, and a mailto
 * fallback when VITE_FORMSPREE_ENDPOINT isn't set.
 */
export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error | mailto
  const [serverError, setServerError] = useState('')
  const inFlight = useRef(false)
  const formRef = useRef(null)
  const statusRef = useRef(null)

  const errors = validate(values)
  const err = (k) => (touched[k] ? errors[k] : undefined)
  const st = (k) => (err(k) ? { type: 'error', message: err(k) } : undefined)
  const set = (k) => (v) => {
    setValues((prev) => ({ ...prev, [k]: v }))
    if (k === 'industry' || k === 'budget') setTouched((t) => ({ ...t, [k]: true }))
  }
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }))

  useEffect(() => {
    const onChoose = (e) => {
      if (site.contact.budgets.includes(e.detail)) setValues((v) => ({ ...v, budget: e.detail }))
    }
    window.addEventListener('balli:choose-package', onChoose)
    return () => window.removeEventListener('balli:choose-package', onChoose)
  }, [])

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

  const focusField = (k) => {
    const form = formRef.current
    const el =
      form?.querySelector(`input[name="${k}"]:not([type="hidden"]), textarea[name="${k}"]`) ??
      form?.querySelector(`[data-field="${k}"] button`)
    el?.focus()
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (inFlight.current || status === 'success') return // no duplicate submissions
    setTouched(Object.fromEntries(FIELDS.map((k) => [k, true])))
    const first = FIELDS.find((k) => errors[k])
    if (first) {
      requestAnimationFrame(() => focusField(first))
      return
    }
    const form = new FormData(formRef.current)
    if (form.get('_gotcha')) return // honeypot filled → bot
    if (!ENDPOINT) {
      setStatus('mailto')
      window.location.href = mailtoHref()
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
      <Card padding={8}>
        <VStack gap={3} role="status" tabIndex={-1} ref={statusRef}>
          <Text type="label" color="accent">
            Sent
          </Text>
          <Text type="display-3" as="h3">
            Thank you — your message is on its way.
          </Text>
          <Text color="secondary">
            I’ll review your details and reply by email. If you don’t see a reply, check your spam folder or write to{' '}
            <Link href={`mailto:${site.email}`}>{site.email}</Link>.
          </Text>
        </VStack>
      </Card>
    )
  }

  return (
    <Card padding={8}>
      <form ref={formRef} onSubmit={onSubmit} noValidate>
        <VStack gap={4}>
          {!ENDPOINT && import.meta.env.DEV && (
            <Banner
              status="warning"
              title="Development notice: the form isn’t connected"
              description="Set VITE_FORMSPREE_ENDPOINT in .env. Until then, submitting opens the visitor’s email app with their details filled in."
              collapsible={false}
            />
          )}
          <Text type="label">Tell me about your business</Text>
          {/* Formspree honeypot: hidden from people and assistive tech (plain input on purpose) */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1 }} />
          <input type="hidden" name="_subject" value={`Free mockup request — ${values.business || 'new enquiry'}`} />

          <Grid columns={{ minWidth: 220 }} gap={4}>
            <TextInput label="Full name" isRequired htmlName="name" autoComplete="name" value={values.name} onChange={set('name')} onBlur={blur('name')} status={st('name')} />
            <TextInput label="Business name" isRequired htmlName="business" autoComplete="organization" value={values.business} onChange={set('business')} onBlur={blur('business')} status={st('business')} />
            <TextInput label="Email address" type="email" inputMode="email" isRequired htmlName="email" autoComplete="email" value={values.email} onChange={set('email')} onBlur={blur('email')} status={st('email')} />
            <TextInput label="Current website" isOptional htmlName="website" inputMode="url" placeholder="yourbusiness.com" value={values.website} onChange={set('website')} onBlur={blur('website')} status={st('website')} />
            <VStack data-field="industry">
              <Selector label="Industry" isRequired htmlName="industry" placeholder="Choose one" options={site.contact.industries} value={values.industry || undefined} onChange={set('industry')} status={st('industry')} />
            </VStack>
            <VStack data-field="budget">
              <Selector label="Estimated budget" isRequired htmlName="budget" placeholder="Choose one" options={site.contact.budgets} value={values.budget || undefined} onChange={set('budget')} status={st('budget')} />
            </VStack>
          </Grid>
          <TextArea
            label="What do you need?"
            isRequired
            htmlName="message"
            rows={5}
            description="Your services, your area, and anything you dislike about your current site."
            placeholder="e.g. We’re a roofing company in Melbourne and need a site that gets more quote requests…"
            value={values.message}
            onChange={set('message')}
            onBlur={blur('message')}
            status={st('message')}
          />
          <VStack hAlign="stretch">
            <Button type="submit" label="Get your free homepage mockup" variant="primary" size="lg" isLoading={status === 'submitting'} />
          </VStack>
          <Text type="supporting" color="secondary">
            No payment needed. Your details are only used to reply to you.
          </Text>

          <VStack ref={statusRef} tabIndex={-1} aria-live="polite">
            {status === 'error' && (
              <Banner
                status="error"
                title="Sorry — your message couldn’t be sent"
                description={`${serverError ? `${serverError} ` : ''}Please try again, or email ${site.email}.`}
                collapsible={false}
              />
            )}
            {status === 'mailto' && (
              <Banner status="info" title="Your email app should have opened" description={`If it didn’t, write to ${site.email} — your message is ready to paste.`} collapsible={false} />
            )}
          </VStack>
        </VStack>
      </form>
    </Card>
  )
}
