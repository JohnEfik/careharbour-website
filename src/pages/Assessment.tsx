import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Printer, RotateCcw } from 'lucide-react'
import { Link } from 'react-router'
import PageHero from '@/components/PageHero'
import { areas } from '@/content/areas'
import { articles } from '@/content/articles'
import { maxScore, scale, summarize } from '@/content/assessment'

const who = ['I am completing this assessment for myself.', 'I am a caregiver supporting another person.', 'I am a care receiver.', 'I am completing this assessment on behalf of someone else.']
const impacts = ['Not at all', 'A little', 'Moderately', 'Significantly', 'Extremely']
const supports = ['Information and educational resources', 'Emotional wellness resources', 'Counselling or mental-health support information', 'Peer or community support', 'Professional guidance', 'Service navigation or referral information', 'Financial or employment information', 'Practical assistance or respite information', 'I am not sure yet']
const access = ['Online resources', 'Telephone', 'Email', 'In-person services', 'Virtual appointment or meeting', 'No preference']
const languages = ['English', 'French', 'Another language']

const blank = { understood: false, who: '', permission: false, ratings: Array<number | null>(8).fill(null), impact: '', priority: '', supports: [] as string[], access: '', goal: '', language: '', otherLanguage: '', interpreter: false, followUp: '' }
type Answers = typeof blank

function Choice({ type = 'radio', name, checked, onChange, title, note }: { type?: 'radio' | 'checkbox'; name: string; checked: boolean; onChange: () => void; title: string; note?: string }) {
  return (
    <label className="flex min-h-14 cursor-pointer items-start gap-4 rounded-2xl border-2 border-input px-5 py-3.5 transition-colors hover:border-harbour hover:bg-muted has-checked:border-harbour has-checked:bg-harbour has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-crescent">
      <input type={type} name={name} checked={checked} onChange={onChange} className="mt-1 size-5 shrink-0 accent-crescent outline-none" />
      <span><span className="font-semibold">{title}</span>{note && <span className="block text-base opacity-90">{note}</span>}</span>
    </label>
  )
}

function Group({ legend, hint, children, grid }: { legend: string; hint?: string; children: ReactNode; grid?: boolean }) {
  return (
    <fieldset className="mt-10">
      <legend className="font-display text-2xl font-bold tracking-tight">{legend}</legend>
      {hint && <p className="mt-1 text-base text-soft">{hint}</p>}
      <div className={`mt-4 grid gap-3 ${grid ? 'sm:grid-cols-2' : ''}`}>{children}</div>
    </fieldset>
  )
}

function UrgentNote({ names }: { names: string[] }) {
  return (
    <div className="border-l-8 border-crescent bg-lamplight p-6">
      <h2 className="text-2xl">You rated {names.length === 1 ? 'an area' : `${names.length} areas`} as needing urgent support</h2>
      <p className="mt-2 font-semibold">{names.join(', ')}</p>
      <p className="mt-2">Please reach out soon. CareHarbour does not see your answers and cannot respond to them.</p>
      <ul className="mt-3 list-disc space-y-1 pl-6">
        <li>If you or someone else is in immediate danger, call <a href="tel:911" className="font-semibold underline underline-offset-4">911</a>.</li>
        <li>For suicide crisis support, call or text <a href="tel:988" className="font-semibold underline underline-offset-4">988</a>, anywhere in Canada.</li>
        <li>In Ontario, call <a href="tel:811" className="font-semibold underline underline-offset-4">811</a> to speak with a nurse, or <a href="tel:211" className="font-semibold underline underline-offset-4">211</a> for community and social services.</li>
      </ul>
    </div>
  )
}

export default function Assessment() {
  const [step, setStep] = useState(0) // 0 intro, 1 to 8 areas, 9 more about you, 10 results
  const [a, setA] = useState<Answers>(blank)
  const [error, setError] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const alert = useRef<HTMLParagraphElement>(null)
  const moved = useRef(false)
  const set = (x: Partial<Answers>) => { setA((old) => ({ ...old, ...x })); setError('') }

  useEffect(() => {
    if (!moved.current) return
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [step])
  useEffect(() => { if (error) alert.current?.focus() }, [error])

  const go = (n: number) => { moved.current = true; setError(''); setStep(n) }
  const next = (e: FormEvent) => {
    e.preventDefault()
    const problem = step === 0
      ? !a.who ? 'Choose who is completing the assessment.' : a.who === who[3] && !a.permission ? 'Confirm that you have permission to answer for this person.' : !a.understood ? 'Confirm that you have read how this assessment works.' : ''
      : step <= 8 ? (a.ratings[step - 1] === null ? 'Choose the answer that fits best.' : '')
      : !a.impact ? 'Choose how much these concerns affect everyday life.' : !a.priority ? 'Choose the area you would like to address first.' : ''
    if (problem) { setError(problem); alert.current?.focus() } else go(step + 1)
  }
  const buttons = (label: string) => (
    <>
      <p ref={alert} tabIndex={-1} role="alert" className={error ? 'mt-8 border-l-8 border-crescent bg-lamplight p-4 font-semibold outline-none' : ''}>{error}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <button type="submit" className="btn bg-crescent text-white hover:bg-deep">{label}</button>
        {step > 0 && <button type="button" onClick={() => go(step - 1)} className="link cursor-pointer">Back</button>}
      </div>
    </>
  )

  if (step === 0) return (
    <>
      <PageHero tone="lamp" back={['CareHarbour Compass', '/compass']} title="CareHarbour Wellness Assessment" lede={<><p>Understand your needs. Identify priorities. Explore your next steps.</p><p className="mt-4">This self-reflection tool takes 5 to 8 minutes. It is not a medical or psychological assessment and does not provide a diagnosis.</p></>} />
      <form onSubmit={next} noValidate className="wrap grid gap-14 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24 lg:py-24">
        <div>
          <h2 ref={heading} tabIndex={-1} className="text-[clamp(2rem,3.6vw,3.25rem)] outline-none">Before you start</h2>
          <p className="mt-5 max-w-[52ch] text-soft">Supporting someone else or managing your own needs can involve many responsibilities. This assessment helps you reflect on eight areas and gives you a summary. There are no right or wrong answers.</p>
          <h3 className="mt-8 text-2xl">What happens to your answers</h3>
          <ul className="mt-3 max-w-[52ch] list-disc space-y-2 pl-6">
            <li>They stay on this page, in your browser. They are not sent to CareHarbour, emailed or saved.</li>
            <li>They disappear when you close, refresh or leave this page. You can print your summary first.</li>
            <li>We ask for them only to prepare your summary. Questions marked optional can be left blank.</li>
            <li>You don't need to give your name or contact details.</li>
          </ul>
          <h3 className="mt-8 text-2xl">This is not an emergency tool</h3>
          <p className="mt-3 max-w-[52ch]">If you or someone else is in immediate danger, call 911. For suicide crisis support in Canada, call or text 988. A low score does not mean someone is safe or does not need help.</p>
        </div>
        <div>
          <Group legend="Who is completing the assessment?">
            {who.map((w) => <Choice key={w} name="who" title={w} checked={a.who === w} onChange={() => set({ who: w })} />)}
          </Group>
          {a.who === who[3] && (
            <div className="mt-6 rounded-2xl bg-lamplight p-5">
              <p>Answer as closely as you can to that person's own experience, and only with appropriate permission.</p>
              <div className="mt-4"><Choice type="checkbox" name="permission" title="I have permission to answer for this person." checked={a.permission} onChange={() => set({ permission: !a.permission })} /></div>
            </div>
          )}
          <div className="mt-10"><Choice type="checkbox" name="understood" title="I understand this is a self-reflection tool, and I have read what happens to my answers." checked={a.understood} onChange={() => set({ understood: !a.understood })} /></div>
          {buttons('Start the assessment')}
        </div>
      </form>
    </>
  )

  if (step <= 9) return (
    <section className="wrap max-w-[860px] py-12 lg:py-16">
      <div className="flex items-baseline justify-between gap-4 text-base font-semibold text-soft"><p>{step <= 8 ? `Question ${step} of 8` : 'Last step'}</p><p>{step <= 8 ? 'All eight are required' : ''}</p></div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-muted" aria-hidden="true"><div className="h-full rounded-full bg-crescent transition-[width] duration-500" style={{ width: `${step / 9 * 100}%` }} /></div>
      <form onSubmit={next} noValidate className="mt-10">
        {step <= 8 ? (() => {
          const { name, question, consider, Icon } = areas[step - 1]
          return (
            <>
              <p className="flex items-center gap-3 font-display text-xl font-bold text-harbour"><Icon className="size-7" strokeWidth={1.8} aria-hidden="true" />{name}</p>
              <h1 ref={heading} id="q" tabIndex={-1} className="mt-4 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.1] outline-none">{question}</h1>
              <p id="q-hint" className="mt-4 max-w-[62ch] text-soft">{consider}</p>
              <div key={step} role="radiogroup" aria-labelledby="q" aria-describedby="q-hint" className="mt-8 grid gap-3">
                {scale.map(([t, m], i) => <Choice key={t} name={`area-${step}`} title={t} note={m} checked={a.ratings[step - 1] === i} onChange={() => set({ ratings: a.ratings.map((r, k) => (k === step - 1 ? i : r)) })} />)}
              </div>
              <div aria-live="polite" className="mt-6">{a.ratings[step - 1] === 4 && <UrgentNote names={[name]} />}</div>
            </>
          )
        })() : (
          <>
            <h1 ref={heading} tabIndex={-1} className="text-[clamp(1.75rem,3.4vw,2.75rem)] outline-none">A little more about what would help</h1>
            <Group legend="To what extent are these concerns affecting everyday life?" grid>{impacts.map((x) => <Choice key={x} name="impact" title={x} checked={a.impact === x} onChange={() => set({ impact: x })} />)}</Group>
            <Group legend="Which area would you most like to address first?" grid>{areas.map((x) => <Choice key={x.slug} name="priority" title={x.name} checked={a.priority === x.slug} onChange={() => set({ priority: x.slug })} />)}</Group>
            <Group legend="What kind of support would you prefer?" hint="Optional. Choose as many as you like." grid>{supports.map((x) => <Choice key={x} type="checkbox" name="supports" title={x} checked={a.supports.includes(x)} onChange={() => set({ supports: a.supports.includes(x) ? a.supports.filter((s) => s !== x) : [...a.supports, x] })} />)}</Group>
            <Group legend="How would you like to access support?" hint="Optional." grid>{access.map((x) => <Choice key={x} name="access" title={x} checked={a.access === x} onChange={() => set({ access: x })} />)}</Group>
            <div className="mt-10">
              <label htmlFor="goal" className="font-display text-2xl font-bold tracking-tight">What is one thing you would like to improve or understand better?</label>
              <p id="goal-hint" className="mt-1 text-base text-soft">Optional. Leave out names and medical details.</p>
              <textarea id="goal" aria-describedby="goal-hint" rows={3} maxLength={500} value={a.goal} onChange={(e) => set({ goal: e.target.value })} className="mt-4 w-full rounded-xl border-2 border-input px-4 py-3" />
            </div>
            <Group legend="Which language do you prefer?" hint="Optional." grid>{languages.map((x) => <Choice key={x} name="language" title={x} checked={a.language === x} onChange={() => set({ language: x })} />)}</Group>
            {a.language === languages[2] && (
              <div className="mt-4 grid gap-4">
                <label className="font-semibold">Which language?<input type="text" maxLength={60} value={a.otherLanguage} onChange={(e) => set({ otherLanguage: e.target.value })} className="mt-2 block h-13 w-full rounded-xl border-2 border-input px-4 font-normal" /></label>
                <Choice type="checkbox" name="interpreter" title="An interpreter would help" checked={a.interpreter} onChange={() => set({ interpreter: !a.interpreter })} />
              </div>
            )}
            <Group legend="Would you like CareHarbour to contact you about resources?" hint="Optional, and separate from this assessment. If you choose yes, your summary will link to our contact form. Your answers will not be sent." grid>{['Yes', 'No'].map((x) => <Choice key={x} name="follow" title={x} checked={a.followUp === x} onChange={() => set({ followUp: x })} />)}</Group>
          </>
        )}
        {buttons(step === 9 ? 'See my summary' : 'Next')}
      </form>
    </section>
  )

  const ratings = a.ratings.map((r) => r ?? 0)
  const s = summarize(ratings)
  const first = areas.find((x) => x.slug === a.priority)!
  const wanted = new Set([first.slug, ...s.highest.map((i) => areas[i].slug)])
  const reading = articles.filter((x) => x.areas.some((k) => wanted.has(k))).slice(0, 4)
  const details = [
    ['Effect on everyday life', a.impact], ['Preferred support', a.supports.join(', ')], ['Preferred access', a.access], ['Personal goal', a.goal.trim()],
    ['Preferred language', [a.language === languages[2] ? a.otherLanguage.trim() || a.language : a.language, a.language === languages[2] && a.interpreter ? 'interpreter helpful' : ''].filter(Boolean).join(', ')],
  ].filter(([, v]) => v)

  return (
    <article className="wrap py-12 lg:py-20">
      <h1 ref={heading} tabIndex={-1} className="big outline-none">Your summary</h1>
      <p className="mt-5 max-w-[60ch] text-xl/relaxed">Thank you for completing the CareHarbour Wellness Assessment. {s.highest.length ? <>You rated {s.highest.length === 1 ? 'this area' : 'these areas'} highest: <strong>{s.highest.map((i) => areas[i].name).join(', ')}</strong>.</> : 'You did not rate any area as needing support right now.'}</p>
      {s.urgent.length > 0 && <div className="mt-10 max-w-[860px]"><UrgentNote names={s.urgent.map((i) => areas[i].name)} /></div>}

      <div className="mt-14 grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        <section>
          <h2 className="text-3xl">Your eight ratings</h2>
          <ul className="mt-6 grid gap-6">
            {areas.map((x, i) => (
              <li key={x.slug} className="break-inside-avoid">
                <div className="flex flex-wrap justify-between gap-x-6"><span className="font-semibold">{x.name}</span><span>{scale[ratings[i]][0]}</span></div>
                <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">{[1, 2, 3, 4].map((n) => <span key={n} className={`h-3 rounded-full ${n <= ratings[i] ? (ratings[i] === 4 ? 'bg-crescent' : 'bg-harbour') : 'bg-border'}`} />)}</div>
              </li>
            ))}
          </ul>
        </section>
        <section className="self-start rounded-[2rem] rounded-br-[8rem] bg-harbour p-8 pb-16 text-white">
          <h2 className="text-3xl">Total: {s.total} out of {maxScore}</h2>
          <p className="mt-3 text-xl font-semibold text-lamp">{s.band}</p>
          <p className="mt-3 text-base">This is a general description of your own answers. It is not a clinical measure, and each rating matters more than the total.</p>
          <dl className="mt-7 grid gap-4 border-t border-white/30 pt-6">
            <div><dt className="text-base text-white/85">Your first priority</dt><dd className="font-semibold">{first.name}</dd></div>
            {details.map(([t, v]) => <div key={t}><dt className="text-base text-white/85">{t}</dt><dd className="font-semibold break-words">{v}</dd></div>)}
          </dl>
        </section>
      </div>

      <section className="mt-16 max-w-[860px]">
        <h2 className="text-3xl">Your next steps</h2>
        <ul className="mt-5 grid gap-1">
          <li><Link to={`/compass#${first.slug}`} className="link text-harbour">Read about {first.name.toLowerCase()}</Link></li>
          {reading.map((x) => <li key={x.slug}><Link to={`/compass/resource-library/${x.slug}`} className="link text-harbour">{x.title}</Link></li>)}
          <li><Link to="/compass/resource-library#services" className="link text-harbour">Find an official service to call</Link></li>
          {a.followUp === 'Yes' && <li><Link to="/contact" className="link text-harbour">Ask CareHarbour to contact you</Link></li>}
        </ul>
        <p className="no-print mt-4 text-base text-soft">Your summary is not saved. Print it before you follow a link.</p>
        <div className="no-print mt-6 flex flex-wrap gap-4">
          <button type="button" onClick={() => window.print()} className="btn bg-crescent text-white hover:bg-deep"><Printer className="size-5" aria-hidden="true" />Print or save as PDF</button>
          <button type="button" onClick={() => { setA(blank); go(0) }} className="btn border-2 border-ink hover:bg-ink hover:text-white"><RotateCcw className="size-5" aria-hidden="true" />Clear and start again</button>
        </div>
        <p className="mt-10 border-t-2 border-ink pt-6 text-base">These results are based on your self-reported responses. They do not constitute a clinical assessment or professional recommendation. A high score is not a diagnosis, and a low score does not mean someone is safe or does not need help. If you are worried about yourself or someone else, speak with a qualified professional.</p>
      </section>
    </article>
  )
}
