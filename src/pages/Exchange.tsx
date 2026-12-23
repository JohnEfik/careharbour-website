import { Link } from 'react-router'
import { ExchangeArt } from '@/components/Art'
import { CheckField, ContactFields, EnquiryForm, SelectField, SensitiveNote, TextField } from '@/components/Form'
import PageHero from '@/components/PageHero'

const formats = [
  ['Featured conversations', 'Interviews with professionals, community leaders and people with lived experience.'],
  ['Video episodes', 'Full episodes and shorter clips on wellness, caregiving, family and community.'],
  ['Podcast and audio', 'Selected discussions and interviews to listen to when it suits you.'],
  ['Live conversations', 'Scheduled live discussions with submitted questions.'],
  ['Community voices', 'Experiences that help people understand different challenges and ways to provide support.'],
]
const topics = ['Caregiver wellness and burnout', 'Mental health and emotional well-being', 'Aging and older-adult support', 'Disability and inclusion', 'Family relationships and communication', 'Health and community-service navigation', 'Social connection and belonging', 'Leadership, innovation and community development']

export default function Exchange() {
  return (
    <>
      <PageHero tone="lamplight" title="Wellness Exchange" art={<ExchangeArt label="Illustration of two people in conversation at microphones" className="absolute inset-0 size-full" />} lede={<><p>Real conversations. Shared experiences. Practical perspectives.</p><p className="mt-4">Wellness Exchange brings individuals, caregivers, professionals and community leaders together to discuss issues that affect everyday well-being.</p></>}>
        <Link to="#take-part" className="btn bg-ink text-white hover:bg-crescent">Take part</Link>
      </PageHero>
      <section className="wrap grid gap-14 py-20 lg:grid-cols-[1fr_1.3fr] lg:gap-24 lg:py-28">
        <div>
          <h2 className="big">What is coming</h2>
          <p className="mt-6 max-w-[44ch] text-xl/relaxed">Episodes are not available here yet. We will add each one with its topic, guest and date once it is published.</p>
          <p className="mt-4 max-w-[44ch] text-soft">You can help shape the first conversations now.</p>
          <Link to="#take-part" className="link mt-4 text-harbour">Suggest a topic or a guest</Link>
        </div>
        <dl className="border-t-2 border-ink">{formats.map(([t, d]) => <div key={t} className="grid gap-1 border-b-2 border-ink py-6 sm:grid-cols-[1fr_1.4fr] sm:gap-8"><dt className="font-display text-2xl/tight font-bold tracking-tight text-harbour">{t}</dt><dd>{d}</dd></div>)}</dl>
      </section>
      <section className="on-dark bg-crescent text-white">
        <div className="wrap py-20 lg:py-24">
          <h2 className="text-xl">Topics we want to talk about</h2>
          <ul className="mt-6 grid gap-x-16 gap-y-3 font-display text-[clamp(1.5rem,2.7vw,2.25rem)] leading-tight font-bold tracking-tight lg:grid-cols-2">{topics.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>
      <section id="take-part" className="wrap grid gap-14 py-20 outline-none lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:py-28">
        <div>
          <h2 className="big">Take part</h2>
          <p className="mt-6 max-w-[44ch]">Suggest a topic, ask a question, share an experience, offer to be a guest, recommend an expert or propose a discussion. Participation depends on review, scheduling and consent.</p>
          <h3 className="mt-9 text-2xl">Your story stays yours</h3>
          <p className="mt-3 max-w-[44ch]">Sending a topic or story does not give us permission to publish or record it. We will ask for your separate, informed consent before using your identity, story, voice or image.</p>
        </div>
        <EnquiryForm subject="Wellness Exchange submission" button="Send submission" thanks="We review submissions before replying. If we would like to talk about yours, we will use the contact details you gave us.">
          <TextField name="Full name" label="Full name" autoComplete="name" required />
          <SelectField name="Submission type" label="What would you like to do?" options={['Suggest a topic', 'Ask a question', 'Share a story or experience', 'Be a guest', 'Recommend a professional or community expert', 'Propose a collaborative discussion']} required />
          <ContactFields />
          <TextField name="Topic or question" label="Topic or question" maxLength={200} required wide />
          <TextField name="Description" label="Brief description" rows={5} maxLength={3000} required />
          <div className="sm:col-span-2"><SensitiveNote /></div>
          <CheckField name="Consent to contact" label="CareHarbour may contact me about this submission." required />
          <CheckField name="Open to discussing publication or recording" label="I am open to discussing publication or recording. (optional) This is not consent to publish." />
        </EnquiryForm>
      </section>
    </>
  )
}
