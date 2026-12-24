import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { ExchangeArt, HeroArt, NetworkArt } from '@/components/Art'
import Compass from '@/components/Compass'
import Drift from '@/components/Drift'
import Pathways from '@/components/Pathways'
import SplitText from '@/components/SplitText'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const topics = ['Caregiver wellness and burnout', 'Mental health', 'Aging', 'Disability and inclusion', 'Family relationships', 'Navigating services', 'Belonging', 'Community leadership']
const steps = [
  ['Understand', 'Identify individual and family needs through information, education and self-reflection tools.'],
  ['Discover', 'Find relevant resources, services, professionals and supportive communities.'],
  ['Learn', 'Use practical, understandable information to make informed decisions.'],
  ['Connect and take action', 'Take meaningful steps towards well-being and quality of life.'],
]

export default function Home() {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.crescent', { rotation: -110, svgOrigin: '500 500', duration: 1.5, ease: 'power3.out' })
      gsap.from('.hero-photo', { scale: 1.18, svgOrigin: '632 500', duration: 1.7, ease: 'power3.out' })
      gsap.to('.art', { yPercent: 7, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '+=800', scrub: true } })
      gsap.from('.route', { scaleX: 0, transformOrigin: 'left', ease: 'none', scrollTrigger: { trigger: '.route', start: 'top 85%', end: 'top 40%', scrub: true } })
    })
  }, { scope: root })

  return (
    <div ref={root}>
        <section className="overflow-x-clip">
          <div className="wrap grid items-center gap-10 pt-8 pb-16 lg:min-h-[min(820px,calc(100svh-80px))] lg:grid-cols-[1.02fr_1fr] lg:gap-6 lg:py-10">
            <div className="relative z-10">
              <h1 className="text-[clamp(2.75rem,5.7vw,5.6rem)] leading-[.98] text-harbour">
                <SplitText tag="span" text={'Connecting People.\nSupporting Lives.\nStrengthening Communities.'} splitType="lines" trigger="load" mask delay={110} duration={1} textAlign="left" className="!whitespace-pre-line" />
              </h1>
              <p className="mt-7 max-w-[46ch] text-xl/relaxed">CareHarbour connects individuals, caregivers and care receivers with relevant information, wellness resources, professional expertise and community support.</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link to="#start" className="btn bg-crescent text-white hover:bg-deep">Find where to start</Link>
                <Link to="/wellness-exchange" className="link text-harbour">Discover Wellness Exchange</Link>
              </div>
            </div>
            <div className="art">
              <svg viewBox="0 0 1040 1000" role="img" aria-label="Illustration of a caregiver and an older woman together, held inside the CareHarbour crescent" className="w-full">
                <defs>
                  <clipPath id="c"><circle cx="632" cy="500" r="405" /></clipPath>
                  <mask id="m"><rect width="1040" height="1000" fill="#fff" /><circle cx="632" cy="500" r="405" fill="#000" /></mask>
                </defs>
                <g clipPath="url(#c)"><rect width="1040" height="1000" fill="#12305f" /><g className="hero-photo"><HeroArt /></g></g>
                <g className="crescent"><circle cx="500" cy="500" r="500" fill="#be2430" mask="url(#m)" /></g>
              </svg>
            </div>
          </div>
        </section>

        <section id="about" className="on-dark bg-deep text-white">
          <div className="wrap grid gap-10 py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-24 lg:py-28">
            <h2 className="text-[clamp(2rem,4.1vw,3.6rem)] leading-[1.08]">Everyone needs support at different stages of life. Finding the right support can be difficult.</h2>
            <div className="self-end text-lg/relaxed">
              <p>That support may be information, guidance, a service, or someone who understands. CareHarbour makes it easier to find by bringing together people, knowledge, technology and community organizations.</p>
              <p className="mt-5">Like a harbour offering shelter, safety and direction, we provide connection, guidance and support.</p>
            </div>
          </div>
        </section>

        <Pathways />
        <Compass />

        <section id="exchange" className="bg-lamplight">
          <div className="grid lg:grid-cols-[1fr_1.15fr]">
            <div className="px-5 py-20 lg:py-28 lg:pr-16 lg:pl-[max(3rem,calc((100vw-1320px)/2))]">
              <h2 className="big">Wellness Exchange</h2>
              <p className="mt-6 max-w-[48ch] text-xl/relaxed">Real conversations about health, caregiving, relationships, wellness and community life. Episodes are coming next. For now, suggest a topic, ask a question or offer to be a guest.</p>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-display text-xl font-bold tracking-tight text-harbour">
                {topics.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link to="/wellness-exchange" className="btn bg-ink text-white hover:bg-crescent">Visit Wellness Exchange</Link>
                <Link to="/wellness-exchange#take-part" className="link">Suggest a topic</Link>
              </div>
            </div>
            <div className="relative min-h-[320px] overflow-hidden sm:min-h-[440px]"><Drift><ExchangeArt label="Illustration of two people in conversation at microphones" className="absolute inset-0 size-full" /></Drift></div>
          </div>
        </section>

        <section id="network" className="wrap py-20 lg:py-32">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <h2 className="big">CareHarbour Partnership Network</h2>
            <p className="self-end text-xl/relaxed">Professionals and organizations working together to improve access to information, resources and community support.</p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-[1.25fr_1fr_1fr]">
            <div className="relative min-h-[300px] overflow-hidden rounded-[2rem] rounded-bl-[10rem] lg:min-h-[460px]"><Drift><NetworkArt label="Illustration of two people meeting in the middle of a bridge" className="absolute inset-0 size-full" /></Drift></div>
            {[['Organizations', 'Introduce your services, the people you serve and the areas you cover. Find partners for community projects.', 'Register your organization', '/partnership-network/register-organization', 'bg-harbour text-white on-dark hover:bg-deep'], ['Professionals', 'Share your expertise, qualifications and interests. Take part in public education and Wellness Exchange.', 'Register as a professional', '/partnership-network/register-professional', 'bg-crescent text-white on-dark hover:bg-deep lg:mt-20']].map(([t, d, c, to, k]) => (
              <Link key={t} to={to} className={`flex min-h-[320px] flex-col rounded-[2rem] p-8 transition-colors duration-300 ${k}`}>
                <h3 className="text-4xl">{t}</h3><p className="mt-5">{d}</p>
                <span className="mt-auto flex items-center justify-between gap-4 pt-8 font-semibold">{c}<ArrowUpRight className="size-7 shrink-0" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
          <p className="mt-8 max-w-[75ch] text-base text-soft">Joining the network does not mean CareHarbour has endorsed, accredited or independently verified an organization or professional.</p>
        </section>

        <section className="wrap pb-24 lg:pb-32">
          <h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">How CareHarbour works</h2>
          <div className="relative mt-12">
            <div className="route absolute top-[13px] right-0 left-0 hidden h-1 bg-harbour lg:block" />
            <ol className="grid gap-10 border-l-4 border-harbour pl-8 lg:grid-cols-4 lg:border-0 lg:pl-0">
              {steps.map(([t, d]) => (
                <li key={t} className="relative lg:pt-14 lg:pr-4"><span className="absolute top-1 -left-[47px] size-7 rounded-full border-[6px] border-white bg-crescent outline-4 outline-harbour lg:top-0 lg:left-0" aria-hidden="true" />
                  <h3 className="text-2xl text-harbour">{t}</h3><p className="mt-2 text-soft">{d}</p></li>
              ))}
            </ol>
          </div>
        </section>
    </div>
  )
}
