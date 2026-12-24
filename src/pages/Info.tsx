import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { HeroArt } from '@/components/Art'
import PageHero from '@/components/PageHero'
import { EMAIL } from '@/content/site'

const updated = 'December 2026'
const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>

const values = [
  ['Humanity', 'We recognize the dignity, experiences and needs of every person.'],
  ['Accessibility', 'We strive to make information, resources and support pathways accessible and inclusive.'],
  ['Respect', 'We value individual differences, lived experiences and meaningful relationships.'],
  ['Becoming', 'We remain open to learning, growth and improvement.'],
  ['Opportunity', 'We create opportunities for knowledge, connection and participation.'],
  ['Universal access', 'We aim to reduce barriers and promote equitable access to information and support.'],
  ['Results', 'We focus on practical outcomes that help people take informed next steps.'],
]
const approach = [
  ['Understand', 'Help individuals and families identify their needs through information, education and self-reflection tools.'],
  ['Connect', 'Help people find relevant resources, services, professionals and supportive communities.'],
  ['Educate', 'Provide practical learning and clear information to support informed decisions.'],
  ['Empower', 'Encourage individuals and communities to take meaningful steps toward well-being and quality of life.'],
]

export function About() {
  return (
    <>
      <PageHero tone="deep" title="About CareHarbour Canada Inc." art={<svg viewBox="227 95 810 810" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" role="img" aria-label="Illustration of a caregiver and an older woman together beside a harbour"><HeroArt /></svg>} lede={<p>We are a Canadian, service-oriented organization that helps individuals, caregivers and care receivers find information, access wellness resources and connect with relevant support.</p>} />
      <section className="wrap grid gap-10 py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-24 lg:py-28">
        <h2 className="text-[clamp(2rem,4.1vw,3.6rem)] leading-[1.08] text-harbour">A world where everyone experiences the power of care, connection and belonging.</h2>
        <div className="self-end"><h3 className="text-2xl">Our mission</h3><p className="mt-3 text-xl/relaxed">Connecting people, knowledge and communities to make appropriate support accessible to all.</p></div>
      </section>
      <section className="bg-lamplight">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-24 lg:py-24">
          <h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">Our philosophy</h2>
          <div className="grid gap-5 text-lg/relaxed">
            <p>People often struggle to understand their options, navigate services and identify the right organizations and professionals to contact. We believe care should be accessible, meaningful and responsive to people's needs.</p>
            <p>We address these gaps by bringing people, knowledge, resources and communities together, through <Link to="/compass" className="font-semibold text-harbour underline underline-offset-4">CareHarbour Compass</Link>, <Link to="/wellness-exchange" className="font-semibold text-harbour underline underline-offset-4">Wellness Exchange</Link> and the <Link to="/partnership-network" className="font-semibold text-harbour underline underline-offset-4">CareHarbour Partnership Network</Link>.</p>
            <p className="font-semibold">Like a harbour offering shelter, safety and direction, CareHarbour provides connection, guidance and support.</p>
          </div>
        </div>
      </section>
      <section className="wrap py-20 lg:py-28">
        <h2 className="big">Our core values</h2>
        <dl className="mt-12 border-t-2 border-ink">{values.map(([t, d]) => <div key={t} className="grid gap-1 border-b-2 border-ink py-6 md:grid-cols-[1fr_1.5fr] md:items-baseline md:gap-12"><dt className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-bold tracking-tight text-harbour">{t}</dt><dd className="max-w-[56ch]">{d}</dd></div>)}</dl>
      </section>
      <section className="on-dark bg-harbour text-white">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-24 lg:py-28">
          <h2 className="big">Our approach</h2>
          <dl className="grid gap-x-14 gap-y-10 sm:grid-cols-2">{approach.map(([t, d]) => <div key={t}><dt className="font-display text-3xl font-bold tracking-tight text-lamp">{t}</dt><dd className="mt-3">{d}</dd></div>)}</dl>
        </div>
      </section>
      <section className="wrap grid gap-8 py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-24 lg:py-24">
        <h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">What CareHarbour is and is not</h2>
        <div className="grid gap-5"><p><strong>We provide</strong> information, wellness resources, educational content, service navigation and opportunities to connect.</p><p><strong>We do not replace</strong> a healthcare provider, regulated professional, emergency service or direct-care agency. If you need professional or clinical support, contact a qualified service.</p></div>
      </section>
    </>
  )
}

function Policy({ title, lede, children }: { title: string; lede: string; children: ReactNode }) {
  return <><PageHero title={title} lede={<><p>{lede}</p><p className="mt-4 text-base text-soft">Last updated {updated}.</p></>} /><div className="wrap pb-20 lg:pb-28"><div className="prose">{children}</div></div></>
}

export function Privacy() {
  return (
    <Policy title="Privacy policy" lede="What this website collects, why, and the choices you have.">
      <h2>Who is responsible</h2>
      <p>CareHarbour Canada Inc. is responsible for this website and for the information you send through it. For any privacy question, write to <Mail />.</p>
      <h2>What we collect</h2>
      <ul>
        <li><strong>Forms.</strong> When you send an enquiry, a Wellness Exchange submission or a Partnership Network registration, we receive the details you type in, such as your name, contact details and message. Each form shows which fields are optional.</li>
        <li><strong>Wellness Assessment.</strong> The assessment runs on a separate CareHarbour platform, not on this website. This website does not receive your answers. Read the privacy information on the platform before you begin.</li>
        <li><strong>Email.</strong> If you email us, we receive your address and what you write.</li>
        <li><strong>Technical records.</strong> Like most websites, this one runs on a hosting service that may record basic details about visits, such as an IP address and the page requested.</li>
      </ul>
      <p>This website does not use advertising or analytics trackers, and it does not have user accounts.</p>
      <h2>Why we use it</h2>
      <p>We use form details to read and answer your message, to review submissions and registrations, and to contact you if you agreed to that. We do not sell your information.</p>
      <h2>Your consent and choices</h2>
      <p>You decide whether to send a form. We ask for your permission before contacting you, and you can withdraw it at any time by writing to us. Sending a story or topic does not allow us to publish it. We would ask for separate consent first.</p>
      <p>Please do not send medical records, financial account details, passwords or other sensitive information.</p>
      <h2>Service providers</h2>
      <p>Our forms are delivered to our email inbox by FormSubmit, an independent form service. FormSubmit, our email provider and our hosting provider may process information on our behalf, and may store or process it outside Canada, where other laws apply.</p>
      <h2>Keeping and protecting information</h2>
      <p>Only people who need your information to answer or review your message should have access to it. We keep it for as long as we need it for the purpose you sent it, or as the law requires, and then delete it. No method of sending information over the internet is completely secure.</p>
      <h2>Seeing or correcting your information</h2>
      <p>You can ask to see the personal information we hold about you, ask us to correct it, or ask us to delete it. Write to <Mail />. We may need to confirm who you are first.</p>
      <h2>Concerns and complaints</h2>
      <p>Tell us first if you can, so we can try to put things right. You can also contact the <a href="https://www.priv.gc.ca/">Office of the Privacy Commissioner of Canada</a>.</p>
      <h2>Changes to this policy</h2>
      <p>If our practices change, we will update this page and the date at the top.</p>
    </Policy>
  )
}

export function Terms() {
  return (
    <Policy title="Terms of use" lede="These terms apply when you use this website, which is run by CareHarbour Canada Inc.">
      <h2>Using this website</h2>
      <p>You may use this website for personal, educational and community purposes. Do not misuse it, try to disrupt it, send unlawful or harmful content, or pretend to be someone else.</p>
      <h2>General information only</h2>
      <p>The content is educational and informational. It is not medical, mental-health, legal, financial or other professional advice. Read the <Link to="/safety">disclaimer and safety information</Link>.</p>
      <h2>Your decisions</h2>
      <p>You are responsible for the decisions you make. Speak with a qualified professional about your own circumstances.</p>
      <h2>Other organizations</h2>
      <p>The services and websites we link to are independent of CareHarbour. We do not control them, and a link or listing is not an endorsement. We cannot guarantee that a service is available or that you will be eligible.</p>
      <h2>Partnership Network registration</h2>
      <p>Registration forms must be accurate and sent by someone with authority to do so. Sending one does not create an account, a partnership or a right to be listed. Registration does not mean CareHarbour has endorsed, accredited, certified or verified anyone.</p>
      <h2>What you send us</h2>
      <p>You keep ownership of what you send. You allow us to read it, store it and use it to respond to you. We will not publish your story, identity, voice or image without separate consent. Send only content you have the right to share.</p>
      <h2>Copyright</h2>
      <p>The CareHarbour name, logo, text and illustrations belong to CareHarbour Canada Inc. or are used with permission. You may print or share pages for non-commercial use if you credit CareHarbour and do not change them.</p>
      <h2>Limits of liability</h2>
      <p>We work to keep this website accurate and available, but we cannot promise that it will always be complete, current or free of errors. To the extent the law allows, CareHarbour is not liable for losses that result from using this website or relying on its content. Nothing in these terms limits rights that the law does not allow to be limited.</p>
      <h2>Changes to these terms</h2>
      <p>We may update these terms. The date at the top shows the latest version. Questions? Write to <Mail />.</p>
    </Policy>
  )
}

export function Accessibility() {
  return (
    <Policy title="Accessibility" lede="We want everyone to be able to use this website.">
      <h2>What we aim for</h2>
      <p>We use the Web Content Accessibility Guidelines (WCAG) 2.2, level AA, as our practical target. We have not had a formal audit, so we do not claim full compliance.</p>
      <h2>What we have built in</h2>
      <ul>
        <li>Every page can be used with a keyboard, with a visible focus outline and a link to skip to the content.</li>
        <li>Headings, form fields and buttons have clear labels for screen readers.</li>
        <li>Text is large, with strong colour contrast, in a typeface designed for people with low vision.</li>
        <li>Meaningful illustrations have text descriptions.</li>
        <li>Form errors say what to fix, next to the field.</li>
        <li>Animation is turned off if your device is set to reduce motion.</li>
        <li>Pages adapt to phones, tablets and computers.</li>
      </ul>
      <h2>Video and audio</h2>
      <p>When we publish episodes, we plan to include captions and transcripts.</p>
      <h2>Tell us about a barrier</h2>
      <p>If something does not work for you, or you need information in another format, write to <Mail />. Tell us the page and what happened, and we will work with you to find a solution.</p>
    </Policy>
  )
}

export function Safety() {
  return (
    <Policy title="Disclaimer and safety information" lede="CareHarbour is not an emergency response service.">
      <h2>If you need help now</h2>
      <ul>
        <li><strong>Immediate danger:</strong> call <a href="tel:911">911</a>.</li>
        <li><strong>Suicidal crisis, or worry that someone may be at risk:</strong> call or text <a href="tel:988">988</a>, anywhere in Canada.</li>
        <li><strong>Community and social services in Ontario that are not an emergency:</strong> call <a href="tel:211">211</a> or visit <a href="https://211ontario.ca/">211ontario.ca</a>.</li>
      </ul>
      <h2>General information</h2>
      <p>Information on CareHarbour is provided for general educational purposes and is not intended to replace medical, mental-health, legal, financial or other professional advice. CareHarbour does not diagnose conditions, prescribe treatment or provide emergency services. Consult an appropriately qualified professional about decisions related to your circumstances.</p>
      <h2>External resources</h2>
      <p>External resources and listings help you explore available options. They do not guarantee eligibility or availability, or constitute an endorsement.</p>
      <h2>The Wellness Assessment</h2>
      <p>The assessment is a self-reflection tool, not an emergency screening tool. A high score is not a diagnosis, and a low score does not mean someone is safe or does not need help. It runs on a separate platform. If you need urgent help, call the numbers above. Do not rely on your assessment answers to reach us.</p>
    </Policy>
  )
}

export function NotFound() {
  return <div className="pb-24"><PageHero title="We can't find that page" lede={<p>It may have moved, or the address may have a typing mistake.</p>}><Link to="/" className="btn bg-crescent text-white hover:bg-deep">Go to the homepage</Link><Link to="/contact" className="link text-harbour">Contact us</Link></PageHero></div>
}
