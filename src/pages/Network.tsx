import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { NetworkArt, ProArt } from '@/components/Art'
import { CheckField, ContactFields, EnquiryForm, SelectField, SensitiveNote, TextField } from '@/components/Form'
import PageHero from '@/components/PageHero'

const opportunities = ['Community resource collaboration', 'Educational and public-awareness initiatives', 'Wellness Exchange guest participation', 'Sponsorship opportunities', 'Organizational subscriptions or licensing discussions', 'Research and knowledge-sharing initiatives', 'Joint community projects']
const endorsement = 'Registration does not mean that CareHarbour has endorsed, accredited, certified or independently verified an organization or professional.'
const portals = [
  ['Organizations', 'Introduce your organization, its services, the people it serves and the areas it covers.', 'Register your organization', '/partnership-network/register-organization', 'bg-harbour hover:bg-deep'],
  ['Professionals', 'Introduce your qualifications, experience, services and areas of interest.', 'Register as a professional', '/partnership-network/register-professional', 'bg-crescent hover:bg-deep lg:mt-16'],
] as const

export function Network() {
  return (
    <>
      <PageHero tone="lamp" title="CareHarbour Partnership Network" art={<NetworkArt label="Illustration of two people meeting in the middle of a bridge" className="absolute inset-0 size-full" />} lede={<p>Bringing professionals and organizations together to strengthen community connections across healthcare, social services, education, community development and related sectors.</p>}>
        <Link to="#join" className="btn bg-ink text-white hover:bg-crescent">Join the network</Link>
      </PageHero>
      <section id="join" className="wrap grid gap-12 py-20 outline-none lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-28">
        <div><h2 className="big">Two ways to join</h2><p className="mt-6 max-w-[40ch] text-soft">Choose the one that fits. You will fill in a short form, and we will reply to talk about next steps.</p></div>
        <div className="grid gap-5 lg:grid-cols-2">
          {portals.map(([t, d, c, to, k]) => (
            <Link key={t} to={to} className={`on-dark flex min-h-[340px] flex-col rounded-[2rem] p-8 text-white transition-colors duration-300 ${k}`}>
              <h3 className="text-4xl">{t}</h3><p className="mt-5">{d}</p>
              <span className="mt-auto flex items-center justify-between gap-4 pt-8 font-semibold">{c}<ArrowUpRight className="size-7 shrink-0" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="on-dark bg-deep text-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:py-28">
          <h2 className="big">Ways to work together</h2>
          <ul className="border-t border-white/40">{opportunities.map((o) => <li key={o} className="border-b border-white/40 py-5 font-display text-2xl/tight font-bold tracking-tight">{o}</li>)}</ul>
        </div>
      </section>
      <section className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:gap-24">
        <div><h2 className="text-3xl">Coming next: member accounts</h2><p className="mt-4 max-w-[52ch] text-soft">Member login, online profiles and profile editing are planned and not available yet. Registering now tells us you are interested and helps us plan them.</p></div>
        <div><h2 className="text-3xl">What registration means</h2><p className="mt-4 max-w-[52ch] text-soft">{endorsement}</p></div>
      </section>
    </>
  )
}

function Register({ title, lede, children }: { title: string; lede: string; children: ReactNode }) {
  return (
    <>
      <PageHero back={['Partnership Network', '/partnership-network']} title={title} lede={<p>{lede}</p>} />
      <div className="wrap grid gap-14 pt-10 pb-20 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:pb-28">
        {children}
        <aside className="self-start lg:order-2">
          <div className="relative mb-8 hidden aspect-[4/3] overflow-hidden rounded-[2rem] rounded-tr-[8rem] lg:block"><ProArt label="Illustration of three professionals talking at a table" className="absolute inset-0 size-full" /></div>
          <h2 className="text-2xl">What happens next</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-6"><li>Your form is sent to our inbox.</li><li>We read it and contact you with any questions.</li><li>We tell you when member accounts are ready.</li></ol>
          <p className="mt-6 text-base text-soft">This form does not create an account or publish a profile. {endorsement}</p>
        </aside>
      </div>
    </>
  )
}
const Consents = () => (
  <>
    <div className="sm:col-span-2"><SensitiveNote /></div>
    <CheckField name="Consent to contact" label="CareHarbour may contact me about this registration." required />
    <CheckField name="Terms and privacy" label={<>I have read and accept the <a href="/terms" target="_blank" className="font-semibold text-harbour underline underline-offset-4">terms of use</a> and <a href="/privacy" target="_blank" className="font-semibold text-harbour underline underline-offset-4">privacy policy</a> (each opens in a new tab).</>} required />
  </>
)
const thanks = 'We will read your registration and contact you using the details you gave us. No account or public profile has been created.'

export function RegisterOrganization() {
  return (
    <Register title="Register your organization" lede="Tell us about your organization's work and how you would like to take part.">
      <EnquiryForm subject="Partnership Network: organization registration" button="Send registration" thanks={thanks}>
        <TextField name="Organization name" label="Legal or operating name" autoComplete="organization" required />
        <SelectField name="Organization type" label="Organization type" options={['Non-profit or charity', 'Healthcare provider', 'Social or community service', 'Education or research', 'Government or public agency', 'Business', 'Faith or cultural organization', 'Other']} required />
        <TextField name="Full name" label="Your full name" hint="The person who will manage the account" autoComplete="name" required />
        <TextField name="Role" label="Your role" hint="For example, program manager" autoComplete="organization-title" />
        <ContactFields />
        <TextField name="Website" label="Website" inputMode="url" autoComplete="url" />
        <TextField name="Location and service areas" label="Main location and service areas" required wide />
        <TextField name="Description and services" label="Your organization, services and programs" rows={5} maxLength={3000} required />
        <TextField name="Populations served" label="Who you serve" />
        <TextField name="Languages" label="Available languages" />
        <TextField name="Referral and eligibility" label="Referral or eligibility information" rows={3} maxLength={1500} />
        <TextField name="Partnership interests" label="How you would like to work together" rows={3} maxLength={1500} />
        <Consents />
      </EnquiryForm>
    </Register>
  )
}

export function RegisterProfessional() {
  return (
    <Register title="Register as a professional" lede="Tell us about your expertise and how you would like to take part.">
      <EnquiryForm subject="Partnership Network: professional registration" button="Send registration" thanks={thanks}>
        <TextField name="Full name" label="Full name" autoComplete="name" required />
        <TextField name="Professional designation" label="Professional designation" hint="If this applies to you" />
        <ContactFields />
        <TextField name="Website" label="Professional website" inputMode="url" autoComplete="url" />
        <TextField name="Area of practice" label="Area of practice or expertise" required wide />
        <TextField name="Qualifications" label="Qualifications and relevant credentials" rows={4} maxLength={2000} required />
        <TextField name="Registration or licensing" label="Registration or licensing body" hint="If this applies to you" />
        <TextField name="Service area" label="Geographic service area" required />
        <SelectField name="Service delivery" label="How you deliver services" options={['In person', 'Virtual', 'Telephone', 'More than one of these', 'Does not apply']} />
        <TextField name="Languages" label="Languages" />
        <TextField name="Collaboration interests" label="How you would like to work together" rows={3} maxLength={1500} />
        <CheckField name="Interested in Wellness Exchange" label="I am interested in taking part in Wellness Exchange. (optional)" />
        <Consents />
      </EnquiryForm>
    </Register>
  )
}
