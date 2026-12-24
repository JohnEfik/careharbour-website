import { useState } from 'react'
import * as Accordion from '@radix-ui/react-accordion' // structure adapted from 21st.dev "Media Accordion" (shadcnspace)
import { Plus } from 'lucide-react'
import { Link } from 'react-router'
import { CarerArt, ProArt, ReceiverArt, SelfArt } from './Art'

const paths = [
  { id: 'self', to: '/compass#individuals', q: "I'm looking for support for myself", a: 'Find information on personal wellness, life transitions, social connection, disability-related needs, aging and community services.', cta: 'Explore individual support', Art: SelfArt, alt: 'Illustration of a person resting in an armchair with a warm drink' },
  { id: 'carer', to: '/compass#caregivers', q: 'I support someone else', a: 'Find resources for family caregivers and anyone giving unpaid support to a relative, friend or loved one.', cta: 'Explore caregiver support', Art: CarerArt, alt: 'Illustration of an adult reading with an older parent' },
  { id: 'receiver', to: '/compass#care-receivers', q: 'I receive care or support', a: 'Understand available services, prepare for conversations and take part in decisions about your own support.', cta: 'Explore care-receiver resources', Art: ReceiverArt, alt: 'Illustration of two friends outdoors, one using a wheelchair' },
  { id: 'pro', to: '/partnership-network', q: 'I work with people who need support', a: 'Share your work, contribute to public education and collaborate with other professionals and organizations.', cta: 'Join the Partnership Network', Art: ProArt, alt: 'Illustration of three professionals talking at a table' },
]

export default function Pathways() {
  const [v, setV] = useState('carer')
  return (
    <section id="start" className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:py-32">
      <div className="relative min-h-[340px] overflow-hidden rounded-[2rem] rounded-tl-[12rem] sm:min-h-[460px] lg:rounded-tl-[20rem]">
        {paths.map((p) => (
          <p.Art key={p.id} label={v === p.id ? p.alt : undefined} className={`absolute inset-0 size-full transition-opacity duration-500 ${v === p.id ? 'opacity-100' : 'opacity-0'}`} />
        ))}
      </div>
      <div>
        <h2 className="big">Where are you starting from?</h2>
        <Accordion.Root type="single" value={v} onValueChange={(x) => x && setV(x)} className="mt-10 border-t-2 border-ink">
          {paths.map((p) => (
            <Accordion.Item key={p.id} value={p.id} className="border-b-2 border-ink">
              <Accordion.Header className="leading-tight">
                <Accordion.Trigger className="group flex min-h-18 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-display text-2xl font-bold tracking-tight transition-colors hover:text-crescent data-[state=open]:text-harbour sm:text-[1.75rem]">
                  {p.q}
                  <Plus className="size-7 shrink-0 text-crescent transition-transform duration-300 group-data-[state=open]:rotate-45" aria-hidden="true" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-close data-[state=open]:animate-open">
                <p className="max-w-[54ch] text-soft">{p.a}</p>
                <Link to={p.to} className="link mt-3 mb-6 text-harbour">{p.cta}</Link>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  )
}
