import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Menu, Phone, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation, useNavigationType } from 'react-router'
import { ASSESSMENT_URL, EMAIL, footer, fullTitle, nav } from '@/content/site'
import logo from '@/logo.svg'
import logoReverse from '@/logo-reverse.svg'

function useSmoothScroll() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const lenis = useRef<Lenis | null>(null)
  const shown = useRef(pathname)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const l = new Lenis()
      const tick = (t: number) => l.raf(t * 1000)
      lenis.current = l
      l.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null }
    })
    return () => mm.revert()
  }, [])

  useEffect(() => {
    const changed = shown.current !== pathname
    shown.current = pathname
    document.title = fullTitle(pathname)
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (changed) lenis.current?.resize()
    if (target) {
      if (lenis.current) lenis.current.scrollTo(target, { immediate: changed })
      else target.scrollIntoView()
      target.tabIndex = -1
      target.focus({ preventScroll: true })
    } else if (changed) {
      if (type !== 'POP') {
        lenis.current?.scrollTo(0, { immediate: true, force: true })
        window.scrollTo(0, 0)
      }
      document.getElementById('main')?.focus({ preventScroll: true })
    }
    ScrollTrigger.refresh()
  }, [pathname, hash, key, type])
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const { key } = useLocation()
  useEffect(() => setOpen(false), [key])
  return (
    <header className="no-print sticky top-0 z-30 bg-white" onKeyDown={(e) => { if (open && e.key === 'Escape') { setOpen(false); toggle.current?.focus() } }}>
      <div className="wrap flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="CareHarbour Canada, home" className="shrink-0"><img src={logo} alt="" width={166} height={48} className="h-12 w-auto" /></Link>
        <nav aria-label="Main" className="hidden gap-4 text-base font-semibold whitespace-nowrap xl:flex min-[1440px]:gap-6 min-[1440px]:text-[17px]">
          {nav.map(([t, to]) => <NavLink key={to} to={to} className="flex min-h-11 items-center decoration-crescent decoration-3 underline-offset-8 hover:underline aria-[current=page]:underline">{t}</NavLink>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link to={ASSESSMENT_URL} className="btn hidden min-h-11 bg-crescent px-4 text-base whitespace-nowrap text-white hover:bg-deep md:inline-flex">Take the Wellness Assessment</Link>
          <Link to="#urgent" className="btn hidden min-h-11 border-2 border-crescent px-4 text-base whitespace-nowrap text-crescent hover:bg-crescent hover:text-white sm:inline-flex"><Phone className="size-4.5" aria-hidden="true" />Urgent help</Link>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)} className="grid size-11 cursor-pointer place-items-center xl:hidden">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      <nav id="menu" aria-label="Main menu" hidden={!open} className="absolute inset-x-0 max-h-[calc(100svh-5rem)] overflow-y-auto border-t border-ink/15 bg-white pb-5 shadow-xl xl:hidden" data-lenis-prevent>
        <div className="wrap flex flex-col">
          <Link to={ASSESSMENT_URL} className="btn my-4 justify-center bg-crescent text-white hover:bg-deep md:hidden">Take the Wellness Assessment</Link>
          {[...nav, ['Resource Library', '/compass/resource-library'], ['Urgent help', '#urgent']].map(([t, to]) => <Link key={t} to={to} className="flex min-h-13 items-center border-b border-ink/15 font-display text-2xl font-bold">{t}</Link>)}
        </div>
      </nav>
    </header>
  )
}

function UrgentHelp() {
  return (
    <section id="urgent" aria-labelledby="urgent-title" className="bg-lamp outline-none">
      <div className="wrap grid gap-8 py-12 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
        <div><h2 id="urgent-title" className="text-3xl">Need help right now?</h2><p className="mt-3 text-base">CareHarbour is not an emergency service.</p></div>
        <ul className="grid gap-6 sm:grid-cols-3">
          {[['911', 'Immediate danger'], ['988', 'Suicide crisis support. Call or text, anywhere in Canada'], ['211', 'Community and social services in Ontario']].map(([n, d]) => (
            <li key={n}><a href={`tel:${n}`} aria-label={`Call ${n}`} className="font-display text-6xl font-bold tracking-tighter underline-offset-8 hover:underline">{n}</a><p className="mt-1 text-base">{d}</p></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Footer({ closing }: { closing: boolean }) {
  return (
    <footer className="no-print on-dark bg-deep text-white">
      <div className={`wrap ${closing ? 'py-20' : 'pt-4 pb-16'}`}>
        {closing && (
          <div className="flex flex-col justify-between gap-8 border-b border-white/25 pb-16 lg:flex-row lg:items-end">
            <h2 className="big max-w-[14ch]">Wherever you are in your journey, you can start here.</h2>
            <div className="flex flex-wrap gap-4">
              <Link to="/compass" className="btn bg-white text-harbour hover:bg-lamp hover:text-ink">Explore Compass</Link>
              <Link to="/contact" className="btn border-2 border-white hover:bg-white hover:text-deep">Contact us</Link>
            </div>
          </div>
        )}
        <div className="grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <img src={logoReverse} alt="CareHarbour Canada" width={194} height={56} className="h-14 w-auto" />
            <p className="mt-6 max-w-[32ch]">Care is our purpose. Connection is our strength. Empowerment is our commitment.</p>
            <a href={`mailto:${EMAIL}`} className="mt-3 inline-flex min-h-11 items-center text-base underline underline-offset-4">{EMAIL}</a>
          </div>
          {footer.map(([t, links]) => (
            <nav key={t} aria-label={t}><h2 className="text-xl">{t}</h2>
              <ul className="mt-3 text-base">{links.map(([x, to]) => <li key={x}><Link to={to} className="flex min-h-10 items-center underline-offset-4 hover:underline">{x}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <p className="mt-14 text-base text-white/85">© {new Date().getFullYear()} CareHarbour Canada Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function Layout() {
  useSmoothScroll()
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-4">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none"><Outlet /></main>
      <UrgentHelp />
      <Footer closing={pathname === '/'} />
    </>
  )
}
