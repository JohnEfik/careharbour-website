import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { areas } from '@/content/areas'
import { ASSESSMENT_URL } from '@/content/site'

export default function Compass() {
  const [on, setOn] = useState(0)
  const turn = useRef(0)
  const pick = (i: number) => {
    const d = ((i * 45 - turn.current) % 360 + 540) % 360 - 180
    turn.current += d
    setOn(i)
  }
  const { name, short, slug } = areas[on]
  return (
    <section id="compass" className="on-dark bg-harbour text-white">
      <div className="wrap grid items-center gap-14 py-20 lg:grid-cols-[1.12fr_1fr] lg:gap-20 lg:py-28">
        <div className="order-2 lg:order-1">
          <div role="group" aria-label="Eight areas of support" className="relative mx-auto aspect-square w-full max-w-[660px]">
            <svg viewBox="0 0 660 660" className="absolute inset-0 size-full" aria-hidden="true">
              <circle cx="330" cy="330" r="232" fill="#12305f" />
              {Array.from({ length: 72 }, (_, i) => (
                <line key={i} x1="330" y1="104" x2="330" y2={i % 9 ? 113 : 124} stroke="#fff" strokeOpacity={i % 9 ? .45 : 1} strokeWidth={i % 9 ? 1.5 : 3} transform={`rotate(${i * 5} 330 330)`} />
              ))}
              <g style={{ transform: `rotate(${turn.current}deg)`, transformOrigin: '330px 330px', transition: 'transform .7s cubic-bezier(.3,1.4,.5,1)' }}>
                <path d="M330 146 L362 330 L298 330 Z" fill="#be2430" stroke="#fff" strokeWidth="2.5" />
                <path d="M330 514 L362 330 L298 330 Z" fill="#fff" />
              </g>
              <circle cx="330" cy="330" r="13" fill="#f6d365" />
            </svg>
            {areas.map(({ name: n, Icon }, i) => {
              const a = (i * 45 - 90) * Math.PI / 180
              return (
                <button key={n} type="button" aria-pressed={i === on} aria-label={n} onClick={() => pick(i)} onMouseEnter={() => pick(i)}
                  style={{ left: `${(50 + 43 * Math.cos(a)).toFixed(3)}%`, top: `${(50 + 43 * Math.sin(a)).toFixed(3)}%` }}
                  className={`absolute grid size-12 -translate-1/2 cursor-pointer place-items-center rounded-full border-2 transition-colors duration-200 sm:size-17 ${i === on ? 'border-lamp bg-lamp text-ink' : 'border-white/70 bg-harbour text-white hover:bg-white hover:text-harbour'}`}>
                  <Icon className="size-5 sm:size-7" strokeWidth={1.8} aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="big">CareHarbour Compass</h2>
          <p className="mt-6 max-w-[52ch] text-xl/relaxed text-white/90">Find information, understand your needs and explore your options across eight areas of support. Turn the compass to see what each one covers.</p>
          <div aria-live="polite" className="mt-9 min-h-46 border-t-2 border-lamp pt-6">
            <h3 className="text-3xl text-lamp">{name}</h3>
            <p className="mt-3 max-w-[48ch]">{short}</p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link to={ASSESSMENT_URL} className="btn bg-white text-harbour hover:bg-lamp hover:text-ink">Take the Wellness Assessment</Link>
            <Link to={`/compass#${slug}`} className="link">Explore Compass</Link>
          </div>
          <p className="mt-7 max-w-[52ch] text-base text-white/85">The assessment takes 5 to 8 minutes. It is a self-reflection tool, not a medical assessment.</p>
        </div>
      </div>
    </section>
  )
}
