import type { ReactNode } from 'react'

const C = { harbour: '#1e4a8c', deep: '#12305f', red: '#be2430', lamp: '#f6d365', light: '#fff2c6', sky: '#cfe0f5', mid: '#7ea6d9', white: '#fff', ink: '#14233b', silver: '#e8edf4' }
const S = { a: '#6b412b', b: '#a9693f', c: '#d79a6e', d: '#f0c4a0', e: '#4e2f20' }
type Hair = 'bun' | 'afro' | 'short' | 'long' | 'hijab' | 'beard' | 'curls'

/** Head drawn around 0,0 (face about 84 x 96). */
function Head({ x, y, s = 1, r = 0, skin, hair, tone = C.ink, look = 1, happy = false }: { x: number; y: number; s?: number; r?: number; skin: string; hair: Hair; tone?: string; look?: 1 | -1; happy?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * look} ${s})`}>
      {hair === 'afro' && <path d="M-58 14C-84-8-72-46-48-54C-38-84 6-92 26-74C58-74 72-40 60-16C72 6 58 24 44 24Z" fill={tone} />}
      {hair === 'long' && <path d="M-46-14C-52-66 44-76 46-10C48 24 44 50 58 76C20 92-40 92-62 74C-44 48-44 20-46-14Z" fill={tone} />}
      {hair === 'bun' && <><circle cx="-30" cy="-58" r="24" fill={tone} /><path d="M-46 8C-60-52-14-70 10-62C44-58 52-24 42 4Z" fill={tone} /></>}
      {hair === 'curls' && <g fill={tone}><circle cx="-40" cy="-18" r="24" /><circle cx="-30" cy="-44" r="26" /><circle cx="0" cy="-56" r="28" /><circle cx="30" cy="-42" r="24" /><circle cx="-46" cy="8" r="18" /></g>}
      <path d="M-20 24V74Q0 92 20 74V24Z" fill={skin} /><path d="M-20 44Q2 62 20 42V52Q2 70-20 58Z" fill="#000" opacity=".13" />
      <circle cx="-41" cy="6" r="10" fill={skin} />
      <path d="M-42-8C-42-44 42-44 42-8V10C42 36 20 50 0 50C-22 50-42 34-42 10Z" fill={skin} />
      {hair === 'beard' && <path d="M-43-2C-36 14-24 18-10 14C4 8 22 8 32 16L42 4C46 44 22 66 2 66C-24 66-46 42-43-2Z" fill={tone} />}
      {(hair === 'short' || hair === 'beard') && <path d="M-45 4C-58-46-24-62 8-58C34-60 50-38 43-14C22-14-4-20-16-30C-22-14-34-8-36 4Z" fill={tone} />}
      {(hair === 'long' || hair === 'bun') && <path d="M-44 0C-52-46-18-60 8-54C36-52 48-30 42-8C24-12 8-24 0-34C-8-16-28-6-44 0Z" fill={tone} />}
      {hair === 'afro' && <path d="M-46 2C-54-48 42-58 45-8C28-26-20-30-34-10Z" fill={tone} />}
      {hair === 'hijab' && <path fillRule="evenodd" d="M-52 0C-58-70 56-72 54-2C54 34 62 62 70 92C30 112-42 112-72 92C-54 60-52 34-52 0ZM-34-6C-34 30-20 47 4 47C28 47 39 28 39-4C36-40-30-42-34-6Z" fill={tone} />}
      <g fill="none" stroke={C.ink} strokeWidth="4" strokeLinecap="round">
        {happy ? <><path d="M-10 0Q-3-8 4 0" /><path d="M20 0Q27-8 33 0" /></> : <><path d="M-4-3v5" strokeWidth="6.5" /><path d="M25-3v5" strokeWidth="6.5" /></>}
        <path d="M12 3Q19 12 11 14" strokeWidth="3" opacity=".55" />
        <path d={happy ? 'M-3 23Q11 38 25 22' : 'M0 25Q11 33 22 24'} stroke={hair === 'beard' ? C.white : C.ink} />
      </g>
      <circle cx="-15" cy="16" r="8" fill={C.red} opacity=".22" />
    </g>
  )
}
const Limb = ({ d, c, w = 48 }: { d: string; c: string; w?: number }) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
const Frame = ({ children, label, className }: { children: ReactNode; label?: string; className?: string }) => (
  <svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>{children}</svg>
)
const Waves = ({ y, c = C.mid, n = 3 }: { y: number; c?: string; n?: number }) => <g fill="none" stroke={c} strokeWidth="6" strokeLinecap="round">{Array.from({ length: n }, (_, i) => <path key={i} d={`M${60 + i * 190 % 640} ${y + i * 38}q18-14 36 0t36 0t36 0`} />)}</g>
const Mug = ({ x, y, c = C.red }: { x: number; y: number; c?: string }) => <g transform={`translate(${x} ${y})`}><path d="M22-14h10q14 0 14 16t-16 16h-8" fill="none" stroke={c} strokeWidth="8" /><path d="M-26-26h52v36q0 20-20 20h-12q-20 0-20-20Z" fill={c} /></g>
const Plant = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g fill={C.harbour}><path d="M0 0C-50-40-66-100-50-150C-10-120 6-60 0 0Z" /><path d="M0 0C-10-70 20-140 60-170C76-110 50-40 0 0Z" fill={C.deep} /><path d="M0 0C30-40 80-60 120-50C100-10 50 10 0 0Z" /><path d="M0 0C-30-40-80-50-114-36C-90 0-40 12 0 0Z" fill={C.deep} /></g><path d="M-48-6H48L36 84H-36Z" fill={C.red} /></g>

/** 810 square, sits in the crescent. */
export function HeroArt() {
  return (
    <svg x="227" y="95" width="810" height="810" viewBox="0 0 810 810">
      <rect width="810" height="810" fill={C.sky} />
      <circle cx="610" cy="250" r="150" fill={C.lamp} />
      <g fill={C.white}><path d="M96 236q8-42 50-38q18-40 60-24q38-8 44 32q34 0 32 30Z" /><path d="M600 128q6-28 34-26q14-28 44-16q28-4 30 22q24 0 22 20Z" /></g>
      <rect y="440" width="810" height="370" fill={C.harbour} /><Waves y={490} n={4} />
      <g transform="translate(120 250)"><path d="M-70 200Q0 160 90 200V214H-70Z" fill={C.deep} /><path d="M-24 0H24L36 186H-36Z" fill={C.white} /><path d="M-27 44H27L30 88H-30Z M-33 132H33L36 176H-36Z" fill={C.red} /><rect x="-32" y="-10" width="64" height="12" fill={C.deep} /><rect x="-19" y="-46" width="38" height="36" fill={C.lamp} /><path d="M-28-46L0-74L28-46Z" fill={C.red} /></g>
      <g transform="translate(700 452)"><path d="M-54 0H54L36 32H-38Z" fill={C.red} /><path d="M0-8V-104L46-8Z" fill={C.white} /><path d="M-6-8V-84L-42-8Z" fill={C.light} /></g>
      {/* caregiver */}
      <path d="M352 830C350 690 372 580 450 546Q520 524 590 550C676 588 694 700 700 830Z" fill={C.lamp} />
      <path d="M470 544Q520 588 572 546L560 536H482Z" fill="#e2b93c" />
      <Head x={510} y={390} s={1.72} r={-7} skin={S.a} hair="afro" tone="#201715" look={-1} happy />
      {/* older woman */}
      <path d="M150 830C146 720 164 640 232 610Q300 588 366 612C430 640 452 730 456 830Z" fill={C.white} />
      <path d="M262 606Q304 654 346 606L370 640Q306 712 236 640Z" fill={C.red} />
      <path d="M300 660L334 652L352 770L312 778Z" fill={C.red} />
      <Head x={318} y={468} s={1.6} r={9} skin={S.d} hair="bun" tone={C.silver} happy />
      {/* embrace */}
      <Limb d="M640 640C640 780 500 790 330 758" c={C.lamp} w={86} />
      <path d="M676 690C654 770 560 800 440 790" fill="none" stroke="#e2b93c" strokeWidth="6" strokeLinecap="round" />
      <g transform="translate(286 748) rotate(8)"><path d="M54-38C10-44-34-34-42-14C-46 12-30 34 6 38L54 40Z" fill={S.a} /><path d="M-34-4H4M-34 12H4" stroke="#000" opacity=".2" strokeWidth="4" strokeLinecap="round" /></g>
      <Limb d="M196 700C196 790 260 826 350 800" c={C.white} w={74} /><path d="M232 742C250 786 300 800 340 792" fill="none" stroke={C.sky} strokeWidth="5" strokeLinecap="round" />
      <path d="M352 762C396 756 424 766 426 786C424 806 396 826 356 828Z" fill={S.d} />
    </svg>
  )
}

export const SelfArt = (p: { className?: string; label?: string }) => (
  <Frame {...p}>
    <rect width="800" height="800" fill={C.lamp} />
    <path d="M150 90H650V460H150Z" fill={C.white} /><path d="M172 112H390V438H172ZM410 112H628V438H410Z" fill={C.sky} /><circle cx="540" cy="220" r="52" fill={C.white} />
    <path d="M172 372Q280 320 390 372V438H172ZM410 380Q520 330 628 366V438H410Z" fill={C.harbour} />
    <rect y="650" width="800" height="150" fill={C.deep} />
    <path d="M196 700C176 560 200 400 290 372H520C612 400 630 560 612 700Z" fill={C.red} />
    <path d="M280 706C270 580 300 490 356 474H450C510 490 536 580 526 706Z" fill={C.white} />
    <Head x={404} y={366} s={1.3} skin={S.b} hair="curls" tone="#2b1a14" happy />
    <Limb d="M300 716H480Q560 716 566 790" c={C.harbour} w={84} /><Limb d="M510 716H330Q240 716 236 790" c="#2a5ba6" w={84} />
    <Limb d="M320 540C300 640 340 660 386 622" c={C.white} w={52} /><Limb d="M488 540C510 640 470 660 428 622" c={C.white} w={52} />
    <path d="M326 590C330 640 356 650 384 626M482 590C478 640 456 650 430 626" stroke={C.sky} strokeWidth="5" fill="none" />
    <Mug x={404} y={606} c={C.deep} /><circle cx="380" cy="610" r="19" fill={S.b} /><circle cx="430" cy="610" r="19" fill={S.b} />
    <path d="M394 562q-10-14 0-26M416 562q-10-14 0-26" stroke={C.mid} strokeWidth="5" fill="none" strokeLinecap="round" />
    <path d="M150 560H246V730H190Q150 730 150 680ZM562 560H658V680Q658 730 618 730H562Z" fill="#a01d28" />
    <Plant x={706} y={650} s={0.9} />
  </Frame>
)

export const CarerArt = (p: { className?: string; label?: string }) => (
  <Frame {...p}>
    <rect width="800" height="800" fill={C.sky} /><path d="M0 0H800V120Q400 210 0 120Z" fill="#bdd3ef" />
    <path d="M400 0V150" stroke={C.deep} strokeWidth="6" /><path d="M320 214Q330 140 400 140T480 214Z" fill={C.red} /><circle cx="400" cy="218" r="20" fill={C.lamp} />
    {/* parent */}
    <path d="M150 640C146 500 180 436 240 420H330C390 440 410 520 408 640Z" fill={C.lamp} />
    <Head x={290} y={326} s={1.3} r={5} skin={S.c} hair="short" tone={C.white} happy />
    {/* adult child */}
    <path d="M418 640C410 480 440 396 500 376H596C660 400 690 500 684 640Z" fill={C.harbour} />
    <Head x={538} y={276} s={1.3} r={-6} skin={S.c} hair="long" tone="#3a2219" look={-1} happy />
    <rect y="620" width="800" height="180" fill={C.red} /><rect y="620" width="800" height="16" fill="#a01d28" />
    <Limb d="M470 440C440 480 420 470 372 462" c="#2a5ba6" w={54} /><circle cx="358" cy="460" r="24" fill={S.c} />
    <Limb d="M640 460C660 570 590 610 500 608" c="#2a5ba6" w={58} /><Limb d="M190 490C180 580 230 612 310 608" c="#e2b93c" w={54} />
    <circle cx="328" cy="604" r="24" fill={S.c} /><circle cx="482" cy="604" r="24" fill={S.c} />
    <g transform="translate(406 610) rotate(-3)"><path d="M-84-66Q-40-80 0-60Q40-80 84-66V24Q40 8 0 28Q-40 8-84 24Z" fill={C.white} /><path d="M0-60V28" stroke={C.mid} strokeWidth="4" /><path d="M-64-40Q-40-46-18-38M-64-18Q-40-24-18-16M18-38Q40-46 64-40M18-16Q40-24 64-18" stroke={C.harbour} strokeWidth="5" fill="none" strokeLinecap="round" /></g>
    <Mug x={150} y={650} c={C.white} /><Mug x={650} y={656} c={C.lamp} />
  </Frame>
)

export const ReceiverArt = (p: { className?: string; label?: string }) => (
  <Frame {...p}>
    <rect width="800" height="800" fill={C.light} /><circle cx="640" cy="170" r="84" fill={C.lamp} />
    <path d="M0 470Q200 370 420 450T800 410V800H0Z" fill={C.mid} /><path d="M0 610Q300 560 800 600V800H0Z" fill={C.harbour} />
    <path d="M118 600V360" stroke={C.deep} strokeWidth="18" /><path d="M118 180C30 200 20 330 60 380C90 410 150 410 178 380C220 330 206 200 118 180Z" fill={C.red} />
    {/* friend */}
    <Limb d="M560 540L548 716" c={C.deep} w={54} /><Limb d="M610 540L624 716" c="#1a3d75" w={54} />
    <path d="M526 736H580V718H540ZM606 736H664L640 718H606Z" fill={C.ink} />
    <path d="M512 570C504 430 520 366 556 350H624C664 370 676 450 664 570Z" fill={C.white} />
    <Head x={586} y={256} s={1.14} r={-5} skin={S.d} hair="short" tone="#a34a24" look={-1} happy />
    {/* wheelchair user */}
    <path d="M236 430L226 620" stroke={C.ink} strokeWidth="14" strokeLinecap="round" /><path d="M204 428H238" stroke={C.ink} strokeWidth="14" strokeLinecap="round" />
    <path d="M254 600C244 480 262 424 300 410H362C404 430 414 510 406 600Z" fill={C.red} />
    <Head x={334} y={318} s={1.14} skin={S.e} hair="afro" tone="#1c1210" happy />
    <Limb d="M300 606H430Q462 608 466 650L474 716" c={C.deep} w={56} /><path d="M452 740H526Q520 712 488 708H452Z" fill={C.ink} />
    <path d="M240 634H440L462 736H530" fill="none" stroke={C.ink} strokeWidth="12" strokeLinejoin="round" strokeLinecap="round" />
    <circle cx="300" cy="662" r="92" fill="none" stroke={C.ink} strokeWidth="14" /><circle cx="300" cy="662" r="76" fill="none" stroke={C.lamp} strokeWidth="6" />
    <path d="M300 586V738M224 662H376M246 608L354 716M354 608L246 716" stroke={C.white} strokeWidth="4" /><circle cx="300" cy="662" r="14" fill={C.ink} /><circle cx="462" cy="742" r="20" fill={C.ink} />
    <Limb d="M290 470C262 540 280 570 330 580" c="#a01d28" w={46} /><circle cx="348" cy="582" r="21" fill={S.e} />
    <Limb d="M390 460C430 480 440 450 458 410" c="#a01d28" w={44} /><Limb d="M540 410C510 450 490 440 478 408" c={C.sky} w={42} /><circle cx="462" cy="386" r="21" fill={S.e} /><circle cx="482" cy="380" r="21" fill={S.d} />
    <Limb d="M644 410C684 470 670 520 640 550" c={C.sky} w={44} /><circle cx="632" cy="556" r="20" fill={S.d} />
  </Frame>
)

const Bubble = ({ x, y, w, h, c, flip = 1, children }: { x: number; y: number; w: number; h: number; c: string; flip?: number; children?: ReactNode }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx="34" fill={c} /><path d={`M${-16 * flip} ${h / 2 - 6}h${46 * flip}l${-52 * flip} 46Z`} fill={c} />{children}</g>

export const ProArt = (p: { className?: string; label?: string }) => (
  <Frame {...p}>
    <rect width="800" height="800" fill={C.red} /><path d="M0 0H800V300Q400 420 0 300Z" fill="#a01d28" />
    <Bubble x={280} y={150} w={210} h={116} c={C.white}><path d="M-64-16H64M-64 14H20" stroke={C.harbour} strokeWidth="12" strokeLinecap="round" /></Bubble>
    <Bubble x={548} y={130} w={170} h={110} c={C.lamp} flip={-1}><path d="M0 28C-56-6-30-44 0-18C30-44 56-6 0 28Z" fill={C.red} /></Bubble>
    <path d="M100 640C96 500 120 440 170 424H256C304 440 326 510 322 640Z" fill={C.lamp} /><Head x={214} y={336} s={1.16} skin={S.b} hair="beard" tone="#221611" />
    <path d="M478 640C474 500 498 440 548 424H630C680 440 704 510 700 640Z" fill={C.white} /><Head x={588} y={336} s={1.16} skin={S.c} hair="hijab" tone={C.mid} look={-1} happy />
    <path d="M280 660C276 530 304 470 354 454H448C500 470 526 540 522 660Z" fill={C.harbour} /><Head x={402} y={362} s={1.22} skin={S.a} hair="bun" tone="#1c1210" happy />
    <rect y="630" width="800" height="170" fill={C.deep} />
    <path d="M300 640L330 560H474L504 640Z" fill={C.silver} /><circle cx="402" cy="600" r="11" fill={C.harbour} />
    <Mug x={190} y={650} c={C.red} /><g transform="translate(610 664) rotate(-8)"><rect x="-54" y="-32" width="108" height="64" fill={C.white} /><path d="M-36-12H30M-36 8H10" stroke={C.mid} strokeWidth="7" strokeLinecap="round" /></g>
  </Frame>
)

const Mic = ({ x, flip = 1 }: { x: number; flip?: number }) => <g transform={`translate(${x} 0) scale(${flip} 1)`}><path d="M-90 640V560L0 500" fill="none" stroke={C.ink} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" /><rect x="-120" y="632" width="60" height="16" rx="8" fill={C.ink} /><g transform="translate(14 486) rotate(52)"><rect x="-26" y="-48" width="52" height="86" rx="26" fill={C.ink} /><path d="M-26-10H26" stroke={C.lamp} strokeWidth="9" /></g></g>

export const ExchangeArt = (p: { className?: string; label?: string }) => (
  <Frame {...p}>
    <rect width="800" height="800" fill={C.harbour} /><path d="M400 0C620 0 800 180 800 400V640H0V400C0 180 180 0 400 0Z" fill="#2a5ba6" />
    <Bubble x={262} y={138} w={230} h={124} c={C.white}><path d="M-70-18H70M-70 14H26" stroke={C.red} strokeWidth="12" strokeLinecap="round" /></Bubble>
    <Bubble x={556} y={166} w={184} h={112} c={C.lamp} flip={-1}><path d="M-48-22V22M-24-8V8M0-28V28M24-14V14M48-20V20" stroke={C.ink} strokeWidth="11" strokeLinecap="round" /></Bubble>
    <path d="M70 660C66 510 96 450 156 432H260C322 450 346 520 342 660Z" fill={C.red} /><Head x={214} y={336} s={1.36} skin={S.a} hair="long" tone="#1c1210" happy />
    <path d="M458 660C454 510 484 450 544 432H646C706 450 734 520 730 660Z" fill={C.light} /><Head x={594} y={340} s={1.36} skin={S.d} hair="beard" tone="#8d98a8" look={-1} />
    <rect y="640" width="800" height="160" fill={C.deep} /><rect y="640" width="800" height="14" fill={C.red} />
    <Limb d="M130 520C120 600 170 630 240 622" c="#a01d28" w={54} /><circle cx="258" cy="620" r="25" fill={S.a} />
    <Limb d="M690 520C700 600 640 624 560 560" c={C.lamp} w={54} /><circle cx="548" cy="546" r="25" fill={S.d} />
    <Mic x={336} flip={-1} /><Mic x={462} />
    <Mug x={400} y={690} c={C.lamp} />
  </Frame>
)

export const NetworkArt = (p: { className?: string; label?: string }) => (
  <Frame {...p}>
    <rect width="800" height="800" fill={C.lamp} /><path d="M0 560Q200 500 400 540T800 520V800H0Z" fill={C.harbour} /><Waves y={600} n={4} />
    <g transform="translate(400 470)">
      <path d="M-330 90Q0-190 330 90" fill="none" stroke={C.red} strokeWidth="26" /><path d="M-330 96H330" stroke={C.deep} strokeWidth="30" strokeLinecap="round" />
      {[-220, -110, 0, 110, 220].map((x) => <path key={x} d={`M${x} 90V${-50 + x * x * .0013}`} stroke={C.red} strokeWidth="9" />)}
      <path d="M-270 96V190M270 96V190" stroke={C.deep} strokeWidth="34" />
    </g>
    <Limb d="M246 470V542M294 470V542" c={C.deep} w={34} /><path d="M214 486C208 400 228 360 250 350H292C318 362 332 400 326 486Z" fill={C.white} /><Head x={270} y={286} s={.86} skin={S.b} hair="curls" tone="#2b1a14" happy />
    <Limb d="M508 470V542M556 470V542" c={C.ink} w={34} /><path d="M476 486C470 400 488 360 510 350H554C580 362 594 400 588 486Z" fill={C.harbour} /><Head x={532} y={286} s={.86} skin={S.d} hair="short" tone="#4a2b1b" look={-1} happy />
    <Limb d="M314 386C340 430 364 436 392 420" c={C.white} w={34} /><Limb d="M488 386C462 430 438 436 410 420" c="#2a5ba6" w={34} /><circle cx="394" cy="418" r="18" fill={S.b} /><circle cx="410" cy="416" r="18" fill={S.d} />
    <path d="M130 170q6-30 36-28q14-28 44-16q28-4 32 24q24 0 22 20Z M560 120q6-26 30-24q12-24 38-14q24-4 28 20q20 0 20 18Z" fill={C.white} />
  </Frame>
)
