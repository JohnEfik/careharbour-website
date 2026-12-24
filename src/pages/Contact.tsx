import { CheckField, ContactFields, EnquiryForm, SelectField, SensitiveNote, TextField } from '@/components/Form'
import PageHero from '@/components/PageHero'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { EMAIL } from '@/content/site'

const faqs = [
  ['Does CareHarbour provide direct healthcare or personal care services?', 'No. CareHarbour provides information, wellness resources, education, service navigation and connections. It does not replace healthcare providers, direct-care agencies or emergency services.'],
  ['Who can use CareHarbour?', 'Individuals, caregivers, care receivers, professionals and organizations can explore the sections that are relevant to them. You do not need an account.'],
  ['Is the Wellness Assessment a medical assessment?', 'No. It is a self-reflection tool that helps you see where information or support may be helpful. It does not diagnose conditions or replace a professional assessment.'],
  ['Does CareHarbour keep my assessment answers?', 'The assessment runs on a separate CareHarbour platform, and this website does not receive your answers. Read the privacy information on the platform before you begin.'],
  ['Does CareHarbour provide referrals?', 'CareHarbour helps you find relevant service information. A listing or resource suggestion does not guarantee acceptance, eligibility, availability or a formal referral.'],
  ['Can organizations and professionals join the network?', 'Yes. The Partnership Network has separate registration forms for organizations and professionals, and we review each one. Member accounts and online profiles are planned and not available yet.'],
  ['Can I participate in Wellness Exchange?', 'Yes. Submit a topic, question, story or guest enquiry. Participation and publication are subject to review, scheduling and consent.'],
  ['Does CareHarbour have an AI assistant?', 'Not yet. One is planned. When it is available it will provide information support only, and will not replace professional advice, diagnosis, treatment or emergency assistance.'],
]

export default function Contact() {
  return (
    <>
      <PageHero tone="harbour" title="Contact CareHarbour" lede={<><p>We welcome your questions, feedback and partnership enquiries.</p><p className="mt-4">General enquiries: <a href={`mailto:${EMAIL}`} className="font-semibold break-words underline underline-offset-[6px]">{EMAIL}</a></p></>} />
      <section className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28">
        <div><h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">Send an enquiry</h2><p className="mt-5 max-w-[40ch] text-soft">Ask about Compass, taking part in Wellness Exchange or joining the Partnership Network.</p><div className="mt-8"><SensitiveNote /></div></div>
        <EnquiryForm subject="Website enquiry" button="Send enquiry" thanks="We will reply using the contact details you gave us. If you need help urgently, use the numbers at the bottom of this page.">
          <TextField name="Full name" label="Full name" autoComplete="name" required />
          <SelectField name="Contacting as" label="I am contacting you as" options={['An individual', 'A caregiver', 'A care receiver', 'A professional', 'An organization representative', 'A media or partnership representative', 'Other']} required />
          <ContactFields />
          <TextField name="Subject" label="Subject" maxLength={150} required />
          <TextField name="Message" label="Message" rows={6} maxLength={4000} required />
          <CheckField name="Consent to contact" label="CareHarbour may contact me about this enquiry." required />
        </EnquiryForm>
      </section>
      <section id="faq" className="bg-lamplight outline-none">
        <div className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-28">
          <h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">Frequently asked questions</h2>
          <Accordion className="border-t-2 border-ink">
            {faqs.map(([q, a]) => <AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent><p>{a}</p></AccordionContent></AccordionItem>)}
          </Accordion>
        </div>
      </section>
    </>
  )
}
