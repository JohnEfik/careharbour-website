import { createContext, use, useId, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { Textarea } from '@/components/ui/textarea'
import { EMAIL } from '@/content/site'

type Errors = Record<string, string>
const Ctx = createContext<{ errors: Errors; clear: (name: string) => void }>({ errors: {}, clear: () => {} })

function useField(name: string, hint?: ReactNode) {
  const id = useId()
  const { errors, clear } = use(Ctx)
  const error = errors[name]
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return { id, error, control: { id, name, 'aria-invalid': error ? true : undefined, 'aria-describedby': described }, clear: () => clear(name) }
}
const Optional = () => <span className="font-normal text-soft">(optional)</span>
const ErrorText = ({ id, children }: { id: string; children?: string }) => children ? <p id={`${id}-error`} className="mt-2 text-base font-semibold text-crescent">{children}</p> : null

type FieldProps = { name: string; label: string; hint?: string; required?: boolean; wide?: boolean }

export function TextField({ name, label, hint, required, wide, rows, ...rest }: FieldProps & { rows?: number } & Pick<ComponentProps<'input'>, 'type' | 'autoComplete' | 'inputMode' | 'maxLength'>) {
  const f = useField(name, hint)
  return (
    <div className={wide || rows ? 'sm:col-span-2' : ''}>
      <Label htmlFor={f.id} className="flex-wrap">{label} {!required && <Optional />}</Label>
      {hint && <p id={`${f.id}-hint`} className="mt-1 text-base text-soft">{hint}</p>}
      <div className="mt-2">
        {rows ? <Textarea {...f.control} rows={rows} required={required} maxLength={rest.maxLength} onChange={f.clear} />
          : <Input {...f.control} {...rest} required={required} onChange={f.clear} />}
      </div>
      <ErrorText id={f.id}>{f.error}</ErrorText>
    </div>
  )
}

export function SelectField({ name, label, hint, required, wide, options, onPick }: FieldProps & { options: string[]; onPick?: (v: string) => void }) {
  const f = useField(name, hint)
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <Label htmlFor={f.id} className="flex-wrap">{label} {!required && <Optional />}</Label>
      {hint && <p id={`${f.id}-hint`} className="mt-1 text-base text-soft">{hint}</p>}
      <div className="mt-2">
        <NativeSelect {...f.control} required={required} defaultValue="" onChange={(e) => { f.clear(); onPick?.(e.target.value) }}>
          <NativeSelectOption value="">Choose one</NativeSelectOption>
          {options.map((o) => <NativeSelectOption key={o}>{o}</NativeSelectOption>)}
        </NativeSelect>
      </div>
      <ErrorText id={f.id}>{f.error}</ErrorText>
    </div>
  )
}

export function CheckField({ name, label, required }: { name: string; label: ReactNode; required?: boolean }) {
  const f = useField(name)
  return (
    <div className="sm:col-span-2">
      <div className="flex items-start gap-4">
        <Checkbox {...f.control} aria-labelledby={`${f.id}-label`} value="Yes" required={required} onCheckedChange={f.clear} className="mt-0.5" />
        <Label id={`${f.id}-label`} htmlFor={f.id} className="block cursor-pointer font-normal">{label}</Label>
      </div>
      <ErrorText id={f.id}>{f.error}</ErrorText>
    </div>
  )
}

export const contactMethods = ['Email', 'Phone', 'No preference']

/** Email, phone and preferred method. Phone becomes required when someone asks for a call. */
export function ContactFields() {
  const [method, setMethod] = useState('')
  return (
    <>
      <TextField name="Email" label="Email address" type="email" autoComplete="email" required />
      <TextField name="Phone" label="Phone number" type="tel" autoComplete="tel" required={method === 'Phone'} />
      <SelectField name="Preferred contact method" label="Preferred contact method" options={contactMethods} onPick={setMethod} required />
    </>
  )
}

const messages: Record<string, string> = {
  'Full name': 'Enter your full name.', Email: 'Enter your email address.', Phone: 'Enter a phone number so we can call you.',
  Message: 'Write your message.', Subject: 'Enter a subject.', 'Consent to contact': 'Tick this box so we can reply to you.', 'Terms and privacy': 'Tick this box to continue.',
}

/** The time in Ontario. FormSubmit stamps its emails in UTC, so we send our own. */
const easternTime = () => `${new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', dateStyle: 'long', timeStyle: 'short' }).format(new Date())} ET`

/** Checks the fields, then sends them to CareHarbour's inbox through FormSubmit. */
export function EnquiryForm({ subject, button, children, thanks }: { subject: string; button: string; children: ReactNode; thanks: string }) {
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const status = useRef<HTMLDivElement>(null)

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === 'sending') return
    const form = e.currentTarget
    const found: Errors = {}
    for (const el of form.elements) {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) || !el.name || el.name === '_honey') continue
      const blank = el.required && el.type !== 'checkbox' && !el.value.trim()
      if (blank || !el.validity.valid) found[el.name] = el.validity.typeMismatch ? 'Enter an email address in the format name@example.com.' : messages[el.name] ?? (el instanceof HTMLSelectElement ? 'Choose one option.' : 'Fill in this field.')
    }
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }
    setState('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), 'Submitted at': easternTime() }), signal: AbortSignal.timeout(20000),
      })
      const body = await res.json()
      if (!res.ok || String(body.success) !== 'true') throw new Error(body.message)
      setState('sent')
    } catch {
      setState('failed')
    }
    requestAnimationFrame(() => status.current?.focus())
  }

  if (state === 'sent') return (
    <div ref={status} tabIndex={-1} role="status" className="rounded-[2rem] rounded-tl-[6rem] bg-lamplight px-8 py-12 outline-none sm:pl-16">
      <h3 className="text-3xl">Thank you. Your message was sent.</h3><p className="mt-4 max-w-[50ch]">{thanks}</p>
    </div>
  )
  return (
    <Ctx value={{ errors, clear: (name) => setErrors((x) => { if (!x[name]) return x; const { [name]: _, ...rest } = x; return rest }) }}>
      <form action={`https://formsubmit.co/${EMAIL}`} method="post" noValidate onSubmit={submit} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <input type="hidden" name="_subject" value={subject} />
        <input type="hidden" name="_template" value="table" />
        <div className="hidden" aria-hidden="true"><input type="text" name="_honey" tabIndex={-1} autoComplete="off" /></div>
        {children}
        <div className="sm:col-span-2">
          <button type="submit" aria-disabled={state === 'sending'} className="btn bg-crescent text-white hover:bg-deep">{state === 'sending' ? 'Sending' : button}</button>
          <p className="mt-5 max-w-[60ch] text-base text-soft">Your message is sent to our inbox by a form service called FormSubmit. Our <a href="/privacy" target="_blank" className="font-semibold text-harbour underline underline-offset-4">privacy policy</a> explains how we use it (opens in a new tab).</p>
        </div>
        {state === 'failed' && (
          <div ref={status} tabIndex={-1} role="alert" className="border-l-8 border-crescent bg-lamplight p-6 outline-none sm:col-span-2">
            <p className="font-semibold">Your message was not sent.</p>
            <p className="mt-1">What you wrote is still here. Try again, or email us at <a href={`mailto:${EMAIL}`} className="font-semibold text-harbour underline underline-offset-4">{EMAIL}</a>.</p>
          </div>
        )}
      </form>
    </Ctx>
  )
}

export function SensitiveNote() {
  return <p className="border-l-8 border-lamp bg-lamplight p-5 text-base">Please do not include detailed medical information, health records, passwords, financial account information or other sensitive details.</p>
}
