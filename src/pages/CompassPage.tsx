import { Link } from 'react-router'
import { CarerArt, ReceiverArt, SelfArt } from '@/components/Art'
import PageHero from '@/components/PageHero'
import { areas } from '@/content/areas'
import { articles } from '@/content/articles'
import { ASSESSMENT_URL } from '@/content/site'

const offers = [
  ['Wellness and needs assessment', 'Structured self-reflection questions that help you see where more information, resources or support may help.', ASSESSMENT_URL],
  ['Educational resources', 'Plain-language articles on caregiving, stress, family conversations and finding services.', '/compass/resource-library'],
  ['Support and service navigation', 'Official phone lines and websites that can point you to community, health and social services.', '/compass/resource-library#services'],
] as const
const later = [
  ['Resource directory', 'A searchable list of organizations and programs, with contact details, eligibility and the date each listing was last checked.'],
  ['AI-assisted information support', 'An assistant to help you explore topics and prepare questions for professionals. It will not diagnose, prescribe or decide who is eligible for a service.'],
  ['Practical tools and guides', 'Checklists, planning worksheets and conversation guides.'],
]
const categories = ['Personal and emotional wellness', 'Aging and older-adult resources', 'Disability and accessibility resources', 'Mental-health information and support pathways', 'Family and relationship resources', 'Social participation and community connection', 'Health-system and community-service navigation', 'Practical daily-living support', 'Financial and social assistance information']

const starts = [
  { id: 'individuals', title: "I'm looking for support for myself", text: 'Find information and resources on personal wellness, life transitions, social connection, disability-related needs, aging and community services.', Art: SelfArt, alt: 'Illustration of a person resting in an armchair with a warm drink', read: ['finding-community-services-in-ontario', 'preparing-for-an-appointment'] },
  { id: 'caregivers', title: 'I support someone else', text: 'Find resources for family caregivers and others who provide unpaid support to a relative, friend or loved one.', Art: CarerArt, alt: 'Illustration of an adult reading with an older parent', read: ['understanding-caregiver-stress', 'family-meeting-about-care', 'time-off-work-to-give-care'] },
  { id: 'care-receivers', title: 'I receive care or support', text: 'Find information to help you understand available services, prepare for conversations and take part in decisions about your support.', Art: ReceiverArt, alt: 'Illustration of two friends outdoors, one using a wheelchair', read: ['preparing-for-an-appointment', 'family-meeting-about-care', 'finding-community-services-in-ontario'] },
]

function Dial() {
  return (
    <svg viewBox="0 0 660 660" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
      <circle cx="330" cy="330" r="300" fill="#12305f" />
      {Array.from({ length: 72 }, (_, i) => <line key={i} x1="330" y1="44" x2="330" y2={i % 9 ? 56 : 72} stroke="#fff" strokeOpacity={i % 9 ? .45 : 1} strokeWidth={i % 9 ? 2 : 4} transform={`rotate(${i * 5} 330 330)`} />)}
      <g transform="rotate(38 330 330)"><path d="M330 96 372 330H288Z" fill="#be2430" stroke="#fff" strokeWidth="3" /><path d="M330 564 372 330H288Z" fill="#fff" /></g>
      <circle cx="330" cy="330" r="17" fill="#f6d365" />
    </svg>
  )
}

export default function CompassPage() {
  return (
    <>
      <PageHero tone="harbour" title="CareHarbour Compass" art={<Dial />} lede={<p>Find information. Understand your needs. Explore your support options. Compass is a starting point whether you are managing your own wellness, supporting a family member or learning about community services.</p>}>
        <Link to={ASSESSMENT_URL} className="btn bg-white text-harbour hover:bg-lamp hover:text-ink">Take the Wellness Assessment</Link>
        <Link to="/compass/resource-library" className="link">Explore resources</Link>
      </PageHero>

      <section className="wrap grid gap-14 py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-24 lg:py-28">
        <div>
          <h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">What you can use today</h2>
          <ul className="mt-8 border-t-2 border-ink">
            {offers.map(([t, d, to]) => (
              <li key={t} className="border-b-2 border-ink py-7"><h3 className="text-2xl"><Link to={to} className="text-harbour underline decoration-2 underline-offset-[6px] hover:text-crescent">{t}</Link></h3><p className="mt-2 max-w-[58ch] text-soft">{d}</p></li>
            ))}
          </ul>
        </div>
        <div className="self-start rounded-[2rem] rounded-br-[8rem] bg-lamplight p-8 pb-14 lg:mt-20">
          <h2 className="text-3xl">Coming next</h2>
          <p className="mt-3 text-base">These are planned and not available yet.</p>
          <dl className="mt-6 grid gap-5">{later.map(([t, d]) => <div key={t}><dt className="font-display text-xl font-bold">{t}</dt><dd className="mt-1 text-base">{d}</dd></div>)}</dl>
        </div>
      </section>

      <section className="wrap pb-20 lg:pb-28">
        <h2 className="big">Choose where to begin</h2>
        <div className="mt-12 grid gap-16 lg:gap-20">
          {starts.map(({ id, title, text, Art, alt, read }, i) => (
            <div key={id} id={id} className="grid items-center gap-8 outline-none lg:grid-cols-2 lg:gap-20">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-[2rem] ${i % 2 ? 'rounded-br-[10rem] lg:order-2' : 'rounded-tl-[10rem]'}`}><Art label={alt} className="absolute inset-0 size-full" /></div>
              <div>
                <h3 className="text-[clamp(1.75rem,2.8vw,2.5rem)]">{title}</h3>
                <p className="mt-4 max-w-[52ch] text-soft">{text}</p>
                <h4 className="mt-6 font-semibold">Good places to start</h4>
                <ul className="mt-1">
                  {read.map((s) => { const a = articles.find((x) => x.slug === s)!; return <li key={s}><Link to={`/compass/resource-library/${s}`} className="link text-harbour">{a.title}</Link></li> })}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="on-dark bg-deep text-white">
        <div className="wrap py-20 lg:py-28">
          <h2 className="big max-w-[14ch]">Eight areas of support</h2>
          <div className="mt-14 grid gap-x-20 gap-y-12 md:grid-cols-2">
            {areas.map(({ slug, name, text, Icon }) => {
              const read = articles.filter((a) => a.areas.includes(slug)).slice(0, 2)
              return (
                <div key={slug} id={slug} className="grid grid-cols-[auto_1fr] gap-x-6 outline-none">
                  <Icon className="mt-0.5 size-9 text-lamp" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <h3 className="text-2xl">{name}</h3><p className="mt-3 text-white/90">{text}</p>
                    {read.length > 0 && <ul className="mt-3 text-base">{read.map((a) => <li key={a.slug}><Link to={`/compass/resource-library/${a.slug}`} className="link">{a.title}</Link></li>)}</ul>}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-24 lg:py-28">
        <div><h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">For individuals and care receivers</h2><p className="mt-5 text-soft">We are building our library around these topics too.</p></div>
        <ul className="columns-1 gap-12 sm:columns-2">{categories.map((c) => <li key={c} className="break-inside-avoid border-b border-ink/25 py-4 font-semibold">{c}</li>)}</ul>
      </section>

      <section className="bg-lamplight">
        <div className="wrap flex flex-col justify-between gap-8 py-16 lg:flex-row lg:items-center">
          <h2 className="max-w-[20ch] text-[clamp(2rem,3.6vw,3.25rem)]">Start by finding out what support may help</h2>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to={ASSESSMENT_URL} className="btn bg-crescent text-white hover:bg-deep">Take the Wellness Assessment</Link>
            <Link to="/compass/resource-library" className="link">Explore resources</Link>
          </div>
        </div>
      </section>
    </>
  )
}
