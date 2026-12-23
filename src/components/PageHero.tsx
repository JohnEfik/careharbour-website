import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import Drift from './Drift'

const tones = {
  harbour: 'on-dark bg-harbour text-white', deep: 'on-dark bg-deep text-white', crescent: 'on-dark bg-crescent text-white',
  lamplight: 'bg-lamplight text-ink', lamp: 'bg-lamp text-ink', white: 'bg-white text-ink',
}

/** Page opening: text beside a picture that runs to the edge of the screen, or text alone. */
export default function PageHero({ title, lede, tone = 'white', art, back, children }: { title: string; lede: ReactNode; tone?: keyof typeof tones; art?: ReactNode; back?: [string, string]; children?: ReactNode }) {
  const text = (
    <>
      {back && <Link to={back[1]} className="link mb-6 text-base"><ArrowLeft className="size-5" aria-hidden="true" />{back[0]}</Link>}
      <h1 className="big max-w-[17ch] text-balance">{title}</h1>
      <div className="mt-6 max-w-[54ch] text-xl/relaxed">{lede}</div>
      {children && <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">{children}</div>}
    </>
  )
  if (!art) return <section className={tones[tone]}><div className={`wrap ${tone === 'white' ? 'pt-14 pb-4 lg:pt-20' : 'py-16 lg:py-24'}`}>{text}</div></section>
  return (
    <section className={`${tones[tone]} grid overflow-x-clip lg:min-h-[560px] lg:grid-cols-[1.15fr_1fr]`}>
      <div className="self-center px-5 py-16 lg:py-24 lg:pr-14 lg:pl-[max(3rem,calc((100vw-1320px)/2))]">{text}</div>
      <div className="relative min-h-[320px] overflow-hidden sm:min-h-[440px]"><Drift>{art}</Drift></div>
    </section>
  )
}
