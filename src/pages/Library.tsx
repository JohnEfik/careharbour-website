import { useState } from 'react'
import { useParams, Link } from 'react-router'
import PageHero from '@/components/PageHero'
import { articles, categories, type Category } from '@/content/articles'
import { services, servicesChecked } from '@/content/services'
import { NotFound } from './Info'

const used = categories.filter((c) => articles.some((a) => a.categories.includes(c)))
const upcoming = categories.filter((c) => !used.includes(c))

export function Library() {
  const [pick, setPick] = useState<Category | null>(null)
  const list = pick ? articles.filter((a) => a.categories.includes(pick)) : articles
  return (
    <>
      <PageHero tone="lamplight" back={['CareHarbour Compass', '/compass']} title="Resource Library" lede={<p>Practical information to help you understand your options, for individuals, caregivers, care receivers and families.</p>}>
        <Link to="#services" className="btn bg-ink text-white hover:bg-crescent">Find a service to call</Link>
      </PageHero>
      <section className="wrap py-16 lg:py-24">
        <h2 className="text-[clamp(2rem,3.6vw,3.25rem)]">Articles</h2>
        <div role="group" aria-label="Filter articles by topic" className="mt-8 flex flex-wrap gap-3">
          {[null, ...used].map((c) => <button key={c ?? 'all'} type="button" aria-pressed={pick === c} onClick={() => setPick(c)} className="min-h-11 cursor-pointer rounded-full border-2 border-harbour px-5 text-base font-semibold text-harbour transition-colors hover:bg-muted aria-pressed:bg-harbour aria-pressed:text-white">{c ?? 'All topics'}</button>)}
        </div>
        <p role="status" className="mt-6 text-base text-soft">{list.length} {list.length === 1 ? 'article' : 'articles'}</p>
        <ul className="mt-3 border-t-2 border-ink">
          {list.map((a) => (
            <li key={a.slug} className="relative grid gap-2 border-b-2 border-ink py-8 transition-colors hover:bg-lamplight lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-4">
              <h3 className="text-[clamp(1.6rem,2.6vw,2.2rem)]"><Link to={`/compass/resource-library/${a.slug}`} className="text-harbour after:absolute after:inset-0">{a.title}</Link></h3>
              <div><p>{a.intro}</p><p className="mt-2 text-base text-soft">{a.categories.join(', ')}. Updated {a.updated}.</p></div>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[65ch] text-base text-soft">Coming next: articles on {upcoming.map((c) => c.toLowerCase()).join(' and ')}.</p>
      </section>
      <section id="services" className="on-dark bg-deep text-white outline-none">
        <div className="wrap py-20 lg:py-28">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
            <h2 className="big">Official places to start</h2>
            <p className="self-end text-lg/relaxed">You can contact these public services directly. We last checked these details in {servicesChecked}.</p>
          </div>
          <ul className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {services.map((s) => (
              <li key={s.name} className="border-t-2 border-lamp pt-6">
                <h3 className="text-2xl">{s.name}</h3><p className="mt-3 text-white/90">{s.what}</p><p className="mt-3 text-base">For: {s.who}</p>
                <p className="mt-2 flex flex-wrap gap-x-7">{s.contact && <a href={`tel:${s.tel}`} className="link">{s.contact}</a>}<a href={s.site} className="link">{s.label}</a></p>
              </li>
            ))}
          </ul>
          <p className="mt-14 max-w-[75ch] text-base text-white/85">A listing does not guarantee availability, eligibility or quality, and is not an endorsement by CareHarbour. These services are independent of us.</p>
        </div>
      </section>
    </>
  )
}

export function ArticlePage() {
  const { slug } = useParams()
  const a = articles.find((x) => x.slug === slug)
  if (!a) return <NotFound />
  const more = articles.filter((x) => x !== a && x.areas.some((k) => a.areas.includes(k))).slice(0, 3)
  return (
    <>
      <PageHero back={['Resource Library', '/compass/resource-library']} title={a.title} lede={<><p>{a.intro}</p><p className="mt-4 text-base text-soft">CareHarbour Canada. Updated {a.updated}.</p></>} />
      <div className="wrap grid gap-14 pt-6 pb-20 lg:grid-cols-[1.6fr_1fr] lg:gap-20 lg:pb-28">
        <article className="prose">
          {a.body}
          <p className="border-t-2 border-ink pt-6 text-base">This article provides general educational information. It is not a substitute for individualized {a.topic} advice from a qualified professional.</p>
        </article>
        <aside className="self-start rounded-[2rem] rounded-tr-[8rem] bg-lamplight p-8 lg:mt-4">
          <h2 className="pr-16 text-2xl">Where to go next</h2>
          <ul className="mt-3">{a.links.map(([t, u]) => <li key={u}><a href={u} className="link text-harbour">{t}</a></li>)}</ul>
          <p className="mt-3 text-base">These services are independent of CareHarbour.</p>
          {more.length > 0 && <><h2 className="mt-9 text-2xl">Related articles</h2><ul className="mt-3">{more.map((x) => <li key={x.slug}><Link to={`/compass/resource-library/${x.slug}`} className="link text-harbour">{x.title}</Link></li>)}</ul></>}
        </aside>
      </div>
    </>
  )
}
