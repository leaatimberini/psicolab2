// Las posiciones relativas de cada escena se calculan con el reloj del reproductor.
// Las ilustraciones también se pueden componer en un SVG sin DOM ni estilos externos.
import type { ReactNode } from 'react'

type Shot = { step: number; t: number }
const ink = '#20204d',
  plum = '#4535aa',
  violet = '#704cef',
  lilac = '#b8a4ff',
  mist = '#e4ddff',
  mint = '#71e8cd',
  jade = '#008574',
  cream = '#fff8e6',
  paper = '#fff',
  coral = '#ff7965',
  brick = '#c94245',
  gold = '#ffc54e'
const block = (x: number, y: number, s = 1, a = 0) =>
  'translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + s + ')'
const wave = (t: number, k = 1) => Math.sin(2 * Math.PI * k * t)
function enter(t: number, at = 0, span = 0.18) {
  const p = Math.min(1, Math.max(0, (t - at) / span))
  return p * p * (3 - 2 * p)
}
function Spark({
  x,
  y,
  t,
  r = 12,
  c = gold,
}: {
  x: number
  y: number
  t: number
  r?: number
  c?: string
}) {
  return (
    <path
      transform={block(x, y, (r * (1 + 0.18 * wave(t + x, 2))) / 12, 8 * wave(t))}
      fill={c}
      d="M0 -15 Q2 -2 12 0 Q2 2 0 15 Q-2 2 -12 0 Q-2 -2 0 -15"
    />
  )
}
function Mark({
  type = 'yes',
  x = 0,
  y = 0,
  s = 1,
}: {
  type?: 'yes' | 'no' | 'ask' | 'warn' | 'plus'
  x?: number
  y?: number
  s?: number
}) {
  return (
    <g transform={block(x, y, s)}>
      <circle
        fill={
          type === 'yes'
            ? jade
            : type === 'no'
              ? brick
              : type === 'ask'
                ? ink
                : type === 'plus'
                  ? violet
                  : gold
        }
        r="22"
      />
      <path
        stroke={type === 'warn' ? ink : paper}
        strokeWidth="5"
        fill="none"
        d={
          type === 'yes'
            ? 'M-10 0L-3 7L10 -7'
            : type === 'no'
              ? 'M-7 -7L7 7M-7 7L7 -7'
              : type === 'warn'
                ? 'M0 -10V2M0 10h.1'
                : type === 'plus'
                  ? 'M0 -9V9M-9 0H9'
                  : 'M-7 -6C-6 -15 9 -14 7 -4C6 0 0 -1 0 3M0 11h.1'
        }
      />
    </g>
  )
}
function Sheet({
  w,
  h,
  color = paper,
  children,
}: {
  w: number
  h: number
  color?: string
  children?: ReactNode
}) {
  return (
    <g>
      <rect x={-w / 2 + 2} y={-h / 2 + 8} width={w} height={h} fill={plum} opacity=".15" rx="16" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={color} rx="16" />
      {children}
    </g>
  )
}
function Page({
  s = 1,
  x = 0,
  y = 0,
  a = 0,
  t,
  good = false,
}: {
  s?: number
  x?: number
  y?: number
  a?: number
  t: number
  good?: boolean
}) {
  return (
    <g transform={block(x, y, s, a)}>
      <Sheet w={145} h={177} />
      <path d="M-45 -58H11" stroke={plum} strokeWidth={11} />
      <path d="M-45 -40H37" stroke={lilac} strokeWidth={6} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={block(-42, -10 + i * 34)}>
          <path d="M0 0H47M0 9H34" stroke={mist} strokeWidth="5" />
          <g opacity={enter(t, 0.05 + i * 0.15)}>
            <Mark type={good || i === 0 ? 'yes' : 'no'} s={0.57} x={81} y={5} />
          </g>
        </g>
      ))}
      {[-2, -1, 0, 1, 2].map((n) => (
        <path key={n} d="M0 -95V-80" transform={block(n * 22, 0)} stroke={ink} strokeWidth="6" />
      ))}
    </g>
  )
}
function Moon({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path transform={block(x, y, s)} fill={gold} d="M-9 -27C-17 -11 0 14 25 9A28 28 0 1 1 -9 -27" />
  )
}
function Clock({ t, day = false }: { t: number; day?: boolean }) {
  return (
    <g>
      <path
        d="M-39 39L-56 60M39 39L56 60M0 -53V-70M-11 -70H11"
        fill="none"
        stroke={ink}
        strokeWidth="10"
      />
      <path
        d="M-70 -23Q-76 -63 -34 -68L-29 -57ZM70 -23Q76 -63 34 -68L29 -57Z"
        fill={day ? gold : coral}
      />
      <circle r="56" fill={day ? jade : violet} />
      <circle r="45" fill={paper} />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={'rotate(' + i * 30 + ')'}
          d="M0 -34V-38"
          stroke={i % 3 ? lilac : ink}
          strokeWidth="4"
        />
      ))}
      <path
        d="M0 0V-24"
        stroke={ink}
        strokeWidth="7"
        transform={'rotate(' + (day ? 25 : 340 + 14 * t) + ')'}
      />
      <path
        d="M0 0V-32"
        stroke={brick}
        strokeWidth="4"
        transform={'rotate(' + ((day ? 90 : 160) + t * 285) + ')'}
      />
      <circle r="6" fill={ink} />
    </g>
  )
}
function Book({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={block(x, y, s)}>
      <path fill={plum} d="M-84 12Q-50 8 0 22Q50 8 84 12L67 -20H-67Z" />
      <path
        fill={paper}
        d="M0 16Q-38 2 -78 5L-60 -28Q-23 -32 0 -18Q23 -32 60 -28L78 5Q38 2 0 16Z"
      />
      <path
        fill="none"
        stroke={lilac}
        strokeWidth="4"
        d="M-51 -17Q-25 -18 -12 -11M-57 -7Q-28 -7 -14 0M51 -17Q25 -18 12 -11M57 -7Q28 -7 14 0M0 13V-15"
      />
      <path fill={coral} d="M27 4L33 25L41 21L49 23L41 1Z" />
    </g>
  )
}
type Person = 'sofia' | 'mateo' | 'operador'
function Student({
  who,
  smile = false,
  t,
  tilt = 0,
  tired = false,
}: {
  who: Person
  smile?: boolean
  t: number
  tilt?: number
  tired?: boolean
}) {
  const sof = who === 'sofia',
    mate = who === 'mateo'
  const face = sof ? '#ffbd94' : mate ? '#da8f63' : '#ffc9a1',
    flush = sof ? '#ec866d' : mate ? '#b45740' : '#e18a67'
  const hair = sof ? ink : mate ? '#482536' : '#353172'
  const coat = sof ? violet : mate ? jade : coral,
    dark = sof ? plum : mate ? '#00665f' : '#cf4748'
  const eye = tired
    ? Math.max(0.09, 0.7 + wave(t, 2))
    : Math.max(0.08, Math.min(1, Math.abs(wave(t + 0.1, 1.3)) * 8))
  return (
    <g>
      {sof && (
        <path
          fill={hair}
          d="M-56 -69C-84 -21 -38 0 -91 49Q-110 87 -66 104H53Q86 90 65 50Q35 26 45 -61Z"
        />
      )}
      <path fill={coat} d="M-102 103Q-98 38 -50 29L-17 18H18L55 28Q93 31 102 103Z" />
      <path
        fill={dark}
        d="M-68 103L-57 60L-54 103M64 103L60 61L82 103M-47 30Q-10 88 40 38L23 23L-15 18Z"
      />
      <path fill={cream} d="M-39 25Q-17 71 34 27L14 15H-19Z" />
      <path fill={face} d="M-23 -17L-26 27Q-4 48 21 28L18 -9Z" />
      <path fill={flush} d="M-24 -4Q-14 20 20 22L17 -9Z" />
      <g transform={'rotate(' + (tilt + wave(t, 1.4) * 2) + ' 0 12)'}>
        <path fill={hair} d="M-30 -7C-77 -31 -67 -115 7 -108Q60 -103 47 -40L4 -27Z" />
        <path
          fill={face}
          d="M-44 -62C-46 -110 47 -106 45 -63L44 -47L52 -33Q55 -28 45 -27Q43 17 7 13Q-23 11 -33 -20L-41 -36Z"
        />
        {sof ? (
          <>
            <path
              fill={hair}
              d="M-33 -29Q-19 -52 9 -75Q33 -56 48 -60Q50 -94 12 -102Q-45 -105 -48 -59Z"
            />
            <path
              fill="none"
              d="M-48 -57Q-36 -86 -2 -92M-51 -42Q-43 -29 -45 -11"
              stroke="#50508e"
              strokeWidth="4"
            />
          </>
        ) : mate ? (
          <g fill={hair}>
            {[
              [-46, -66, 22],
              [-34, -87, 25],
              [-11, -97, 20],
              [7, -95, 25],
              [32, -89, 19],
              [42, -81, 14],
              [-39, -47, 15],
            ].map(([cx, cy, r]) => (
              <circle key={cx} cx={cx} cy={cy} r={r} />
            ))}
            <path
              stroke="#794358"
              strokeWidth="4"
              d="M-41 -83Q-42 -95 -29 -98M-13 -103Q-4 -114 9 -105"
              fill="none"
            />
          </g>
        ) : (
          <path
            d="M-44 -42Q-50 -113 1 -106Q41 -109 58 -83Q46 -65 11 -71L-17 -73L-24 -44L-28 -26Z"
            fill={hair}
          />
        )}
        <circle cx="-33" cy="-34" r="12" fill={face} />
        <path
          fill="none"
          d="M-38 -34Q-34 -41 -29 -32M21 -44L26 -30L21 -28"
          stroke={flush}
          strokeWidth="3"
        />
        <ellipse cx="-3" cy="-26" rx="9" ry="5" fill={flush} opacity=".54" />
        {sof && <circle cx="-34" cy="-17" r="8" stroke={gold} strokeWidth="4" fill="none" />}
        <path
          fill="none"
          stroke={ink}
          strokeWidth="4"
          d={smile ? 'M-12 -56Q-4 -61 5 -57M30 -55Q36 -59 41 -56' : 'M-12 -55L5 -59M31 -57L40 -54'}
        />
        {[1, 37].map((cx) => (
          <ellipse key={cx} cx={cx} cy={-44 + (tired ? 3 : 0)} rx="3.1" ry={5.4 * eye} fill={ink} />
        ))}
        {mate && (
          <g stroke={ink} strokeWidth="3.3" fill="none">
            <circle cx="-3" cy="-43" r="16" />
            <circle cx="37" cy="-43" r="14" />
            <path d="M13 -45Q17 -49 23 -45M-19 -46L-34 -44" />
          </g>
        )}
        <path
          stroke={ink}
          strokeWidth="3.2"
          d={smile ? 'M8 -15Q18 -3 30 -16' : tired ? 'M9 -13Q17 -18 24 -14' : 'M11 -13L25 -14'}
          fill="none"
        />
      </g>
      {mate && <path stroke={mint} strokeWidth="4" fill="none" d="M-30 52L-25 85M24 51L22 82" />}
      {sof && (
        <path
          d="M-49 45Q-26 65 6 68L12 75L17 67Q30 63 39 52"
          fill="none"
          stroke={gold}
          strokeWidth="3.5"
        />
      )}
    </g>
  )
}
function Table({ t = 0 }: { t?: number }) {
  return (
    <g>
      <ellipse fill={plum} cx="288" cy="355" rx="239" ry="15" opacity=".14" />
      <rect fill={ink} x="49" y="317" width="485" height="16" rx="7" />
      <path d="M75 333L68 358H85L94 333M488 333L497 358H513L507 333" fill={plum} />
      <g transform="translate(61 267)">
        <path d="M15 14L12 43Q12 50 34 50Q56 50 56 43L52 14Z" fill={gold} />
        <path d="M54 20C80 16 71 42 55 39" fill="none" stroke={gold} strokeWidth="8" />
        <path stroke={paper} d="M24 22L26 39" strokeWidth="5" />
        {[0, 13].map((k) => (
          <path
            key={k}
            d="M0 0Q-8 -8 0 -16T1 -34"
            transform={block(26 + k, 5 - wave(t) * 2)}
            fill="none"
            stroke={paper}
            strokeWidth="4"
            opacity={0.65 + wave(t + k) * 0.25}
          />
        ))}
      </g>
    </g>
  )
}
function Night({ t }: { t: number }) {
  return (
    <g>
      <path d="M40 273V126C40 23 106 20 210 20S374 23 374 126V273Z" fill={ink} />
      <path d="M40 202Q119 122 206 187T374 168V273H40Z" fill={plum} />
      <path d="M40 240V190M206 35V259M40 144H374" stroke={lilac} strokeWidth="8" />
      <Moon x={111} y={85} s={1.26} />
      {[
        [66, 97],
        [170, 58],
        [140, 125],
        [312, 70],
        [252, 44],
        [347, 126],
        [279, 110],
      ].map(([x, y], i) => (
        <Spark key={i} x={x} y={y} t={t + i * 0.14} c={cream} r={i % 2 ? 8 : 5} />
      ))}
    </g>
  )
}
function Sleep({ step, t }: Shot) {
  const relaxed = step === 4
  return (
    <g>
      {step === 0 ? (
        <Night t={t} />
      ) : (
        <ellipse cx="230" cy="197" rx="181" ry="153" fill={relaxed ? '#a5efdf' : '#cfc3ff'} />
      )}
      <StudentAt
        who="sofia"
        x={209}
        y={198}
        s={1.2}
        tilt={step === 0 ? 8 + t * 9 : step === 1 ? 9 + wave(t) * 6 : relaxed ? -7 : -5}
        t={t}
        tired={step < 2}
        smile={relaxed}
      />
      <Table t={t} />
      {step === 0 ? (
        <g transform={block(210, 273)}>
          <path
            fill="#8f88ee"
            stroke={paper}
            strokeWidth="4"
            d="M-77 -53H74Q82 -53 80 -45L62 40H-65Z"
          />
          <rect x="-87" y="35" rx="5" width="169" height="10" fill={plum} />
          <Spark x={2} y={-7} t={t} c={paper} />
        </g>
      ) : (
        <Book x={213} y={296} s={1.13} />
      )}
      {step === 0 && (
        <g transform={block(435, 195, 1.6, 8 + wave(t, 3) * 2)}>
          <Clock t={t} />
        </g>
      )}
      {step === 1 && (
        <g transform={block(434, 165)}>
          {[93, 66, 40, 14].map((r, i) => (
            <circle key={i} r={r} fill={[paper, coral, paper, coral][i]} />
          ))}
          <g
            transform={block(33 * wave(t), 27 + 22 * wave(t + 0.75), 1)}
            stroke={plum}
            strokeWidth={6}
            fill="none"
          >
            <circle r="42" strokeDasharray="6 10" />
            <path d="M-60 0H-24M24 0H60M0 -60V-24M0 24V60" />
          </g>
        </g>
      )}
      {step === 2 && (
        <>
          <Page x={438} y={159 + 20 * (1 - enter(t))} a={8} s={1.41} t={t} />
          <Mark x={342} y={76} type="warn" s={1.4} />
        </>
      )}
      {step === 3 && (
        <g transform={block(435, 169)}>
          <circle r="99" fill={ink} />
          <circle r="102" fill="none" stroke={violet} strokeWidth="6" />
          <path
            fill="none"
            d="M-24 -53Q26 -76 51 -30M52 -40L52 -25L37 -29 M49 21 Q25 67 -21 50M-11 61L-24 49L-9 43M-61 14Q-66 -17 -52 -31L-54 -20L-52 -31L-66 -30"
            stroke={paper}
            strokeWidth="5"
          />
          <Moon x={-47} y={-48} s={0.85} />
          <Mark x={53} y={-3} type="no" />
          <Mark x={-47} y={41} type="warn" />
          <circle cx="102" cy="0" transform={'rotate(' + t * 360 + ')'} fill={gold} r="10" />
          <path
            d="M-102 -106Q-53 -128 -69 -99T-101 -98T-65 -99T-76 -70"
            fill="none"
            stroke={plum}
            strokeWidth="6"
          />
        </g>
      )}
      {relaxed && (
        <g>
          <g transform="translate(432 199) scale(-1.14 1.14)">
            <circle cx="-42" cy="-95" r="37" fill="#353172" />
            <Student who="operador" t={t + 0.1} tilt={14} smile />
            <circle cx="-35" cy="-24" r="6" fill={gold} />
          </g>
          <Page x={324} y={256} s={0.93} a={5} t={t} good />
          <Spark x={536} y={132} c={jade} t={t} r={19} />
          <Spark x={321} y={62} t={t} r={16} />
        </g>
      )}
    </g>
  )
}
type PersonAtProps = Parameters<typeof Student>[0] & { x: number; y: number; s: number }
function StudentAt({ x, y, s, ...p }: PersonAtProps) {
  return (
    <g transform={block(x, y, s)}>
      <Student {...p} />
    </g>
  )
}

// Mateo contrasta el mismo titular con una fecha, una ubicación y la escuela concreta.
function School({
  x = 0,
  y = 0,
  s = 1,
  closed = false,
  roof = plum,
}: {
  x?: number
  y?: number
  s?: number
  closed?: boolean
  roof?: string
}) {
  return (
    <g transform={block(x, y, s)}>
      <path d="M-57 -12H57V34H-57Z" fill={gold} />
      <path d="M-61 -18H61V-9H-61Z" fill={roof} />
      <path d="M-24 -20V34H24V-20L0 -44Z" fill={cream} />
      <path d="M-29 -20L0 -45L29 -20" stroke={roof} fill="none" strokeWidth="9" />
      <circle cy="-16" r="8" fill={roof} />
      <path d="M-9 34V6H9V34M-46 0H-35V17H-46M46 0H35V17H46" fill={ink} />
      <path d="M-62 34H62" strokeWidth="5" stroke={ink} />
      {closed && <path d="M-54 40L54 -45" stroke={brick} strokeWidth="9" />}
    </g>
  )
}
function Chat({
  x,
  y,
  t,
  progress = 1,
  correct = false,
}: {
  x: number
  y: number
  t: number
  progress?: number
  correct?: boolean
}) {
  return (
    <g
      opacity={progress}
      transform={block(
        x - 52 * (1 - progress),
        y + 16 * (1 - progress),
        0.6 + 0.4 * progress,
        1.5 * wave(t),
      )}
    >
      <path d="M-60 31L-65 64L-22 43" fill={paper} />
      <Sheet w={151} h={92}>
        <School s={0.8} closed />
        <Mark x={68} y={-32} type={correct ? 'yes' : 'warn'} />
      </Sheet>
    </g>
  )
}
function News({ step, t }: Shot) {
  return (
    <g>
      <path
        fill="#b7efeb"
        d="M91 334Q13 264 55 147C95 34 227 4 338 97Q417 152 537 120L555 287Q466 346 350 334Z"
      />
      <Spark x={78} y={111} r={17} c={jade} t={t} />
      <Spark x={268} y={45} r={12} t={t + 0.2} />
      <StudentAt
        who="mateo"
        x={176}
        y={210}
        t={t}
        tilt={step === 4 ? -3 : step === 0 ? 13 : 5}
        s={1.23}
        smile={step === 4}
      />
      <path fill="#00665f" d="M55 336Q28 257 111 268L199 295L181 337Z" />
      <g transform={block(242, 273 + wave(t) * 4, 1, 14 + wave(t) * 2)}>
        <rect x="-29" y="-56" width="64" height="110" rx="12" fill={ink} />
        <rect x="-23" y="-54" width="61" height="108" rx="12" fill={violet} />
        <rect x="10" y="-46" width="21" height="32" fill={lilac} rx="8" />
        <circle cx="20" cy="-37" r="6" fill={ink} />
        <circle cx="20" cy="-24" r="4" fill={paper} />
        <Spark x={6} y={2} t={t} c={paper} r={9} />
        <path
          fill="#da8f63"
          d="M-53 44L-47 4Q-46 -14 -28 -26L-27 -13L-12 -17Q2 -18 -4 -5L-17 3L-11 4Q-4 8 -17 17Q-7 22 -19 31Q-18 46 -32 51Z"
        />
      </g>
      <path fill={jade} d="M75 280Q66 343 134 345L199 337L187 288L137 291Q145 263 141 257Z" />
      <path d="M176 289L188 337" stroke={mint} strokeWidth="7" />
      {step === 0 && (
        <g transform={block(429, 189 + 9 * wave(t), 1, 6)}>
          <Sheet w={211} h={258} />
          <circle cx="-69" cy="-93" fill={violet} r="17" />
          <path d="M-37 -99H50M-37 -84H11" fill="none" stroke={plum} strokeWidth="7" />
          <rect fill={mist} x="-86" y="-57" width="172" height="118" rx="11" />
          <School s={1.23} y={6} closed />
          <path d="M-74 84H74M-74 101H27" strokeWidth="9" stroke={lilac} />
          <Mark type="warn" x={95} y={-118} s={1.37 + 0.07 * wave(t, 2)} />
        </g>
      )}
      {step === 1 && (
        <g>
          <path
            d="M283 213Q331 64 426 74M289 218Q375 169 442 192M290 228Q371 270 399 302"
            stroke={jade}
            strokeWidth="5"
            strokeDasharray="5 14"
            strokeDashoffset={-140 * t}
            fill="none"
          />
          {[
            [417, 79],
            [467, 192],
            [399, 303],
          ].map(([x, y], i) => (
            <Chat key={i} x={x} y={y} progress={enter(t, 0.18 * i, 0.27)} t={t + 0.1 * i} />
          ))}
        </g>
      )}
      {step === 2 && (
        <g transform={block(425, 187, 1, -6)}>
          <Sheet w={202} h={244} />
          <rect x="-75" y="-97" width="76" height="68" fill={mist} rx="6" />
          <path d="M-75 -76V-94H1V-76" fill={violet} />
          <path d="M-60 -87V-104M-15 -87V-104" stroke={ink} strokeWidth="6" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              key={i}
              x={-62 + 20 * (i % 3)}
              y={i < 3 ? -70 : -53}
              width="10"
              height="10"
              fill={i === 4 ? brick : plum}
              rx="2"
            />
          ))}
          <path d="M52 -22 Q3 -79 38 -89 Q56 -97 68 -87 Q92 -70 52 -22" fill={brick} />
          <circle cx="53" cy="-68" r="11" fill={paper} />
          <School y={37} s={1.04} closed />
          <path d="M-69 91H68" strokeWidth={8} stroke={lilac} />
          <g transform={block(-42 + 86 * enter(t, 0.09, 0.52), -64 + 89 * enter(t, 0.43, 0.45))}>
            <path d="M38 42L85 101" stroke={ink} strokeWidth="18" />
            <circle r="61" stroke={plum} fill={mint} fillOpacity=".22" strokeWidth="10" />
            <path d="M-45 -13Q-39 -36 -17 -43" fill="none" stroke={paper} strokeWidth="8" />
          </g>
        </g>
      )}
      {step === 3 && (
        <g>
          <path
            d="M377 98Q552 112 479 220L444 293L348 162Z"
            stroke={plum}
            strokeWidth="5"
            strokeDasharray="8 10"
            strokeDashoffset={-123 * t}
            fill="none"
          />
          <g transform={block(382, 111, 0.93, -9)}>
            <Sheet w={159} h={143} />
            <path d="M-53 -47H6M-53 52H46" stroke={plum} strokeWidth="8" />
            <School y={5} s={0.88} closed />
          </g>
          <g transform={block(480, 243, enter(t, 0.08, 0.32), 8)}>
            <Sheet w={153} h={172} />
            <circle cy="-55" cx="-41" fill={gold} r="14" />
            <path stroke={plum} strokeWidth="8" d="M-10 -55H46M-48 55H50" />
            <School y={5} s={0.87} closed />
          </g>
          <Mark x={386} y={237} s={1.47 * enter(t, 0.4, 0.17)} />
        </g>
      )}
      {step === 4 && (
        <g>
          <Chat t={t} correct x={425} y={97} progress={enter(t, 0, 0.23)} />
          <g transform={block(435, 240, enter(t, 0.14, 0.32), -4)}>
            <Sheet w={229} h={128} />
            <path d="M-92 44L-90 82L-53 59" fill={paper} />
            <School x={-53} s={0.72} roof={jade} />
            <School x={56} s={0.7} roof={coral} />
            <Mark x={99} y={-51} s={1.29} type="ask" />
          </g>
          <Spark x={322} y={92} t={t} r={14} c={violet} />
        </g>
      )}
    </g>
  )
}

// La ballena permanece reconocible cuando se reorganizan los grupos.
type Animal = { x: number; y: number; s: number; t: number }
function Whale({ x, y, s, t, dolphin = false }: { dolphin?: boolean } & Animal) {
  const body = dolphin ? '#087e98' : violet,
    fin = dolphin ? '#055974' : plum
  return (
    <g transform={block(x, y + 6 * wave(t), s, wave(t) * 3)}>
      <g transform={'rotate(' + 12 * wave(t, 1.5) + ' -100 1)'}>
        <path
          fill={fin}
          d="M-76 48Q-148 45 -176 -50Q-204 -50 -219 -95Q-182 -100 -160 -78Q-154 -111 -118 -125Q-105 -83 -144 -54Q-125 -2 -66 -19Z"
        />
        <path
          fill={body}
          d="M-67 20Q-139 19 -161 -51Q-192 -52 -207 -89Q-174 -88 -157 -69Q-150 -99 -121 -118Q-124 -79 -151 -56Q-112 -6 -65 -23Z"
        />
      </g>
      {dolphin ? (
        <>
          <path
            d="M-120 -6Q-98 -18 -77 -35Q-41 -66 -66 -99Q-13 -96 -6 -55Q101 -71 125 -22L172 -15Q179 -8 157 0L111 13Q83 52 -33 42Q-78 44 -130 16Z"
            fill={body}
          />
          <path
            d="M-126 12Q-25 28 49 3Q95 -11 115 0L171 -10Q159 8 111 14Q68 62 -63 40Q-106 32 -126 12"
            fill={cream}
          />
          <path d="M89 -9Q101 4 125 -3" stroke={ink} strokeWidth="5" fill="none" />
        </>
      ) : (
        <>
          <path
            fill={body}
            d="M-128 -3C-29 -28 -50 -91 71 -89Q164 -89 158 -3Q154 86 31 86Q-78 92 -130 19Z"
          />
          <path
            fill="#947fff"
            d="M-128 -4C-29 -30 -45 -96 76 -89Q128 -86 146 -54Q96 -89 -4 -47Q-80 -13 -128 -4"
          />
          <path d="M-115 30Q-9 76 77 23Q127 38 158 -6Q153 83 33 86Q-69 94 -115 30Z" fill={cream} />
          <path
            stroke="#e5b99b"
            fill="none"
            strokeWidth={4}
            d="M124 27Q119 45 100 55M97 31Q86 60 55 71M71 37Q48 62 21 70M35 49Q18 63 -3 67"
          />
          <path d="M77 21Q127 42 158 -5" stroke={ink} strokeWidth="5" fill="none" />
          {[
            [51, -64],
            [72, -71],
            [95, -65],
          ].map(([cx, cy], i) => (
            <ellipse key={i} fill={mist} cx={cx} cy={cy} rx="7" ry="4" />
          ))}
        </>
      )}
      <path
        transform={'rotate(' + (-11 + 14 * wave(t, 1.75)) + ' -5 24)'}
        d="M-9 12Q-53 8 -70 78Q-17 83 8 32Q16 6 -9 12"
        fill={fin}
      />
      <ellipse
        cx={dolphin ? 72 : 53}
        cy={dolphin ? -17 : -8}
        rx="11"
        ry={Math.max(0.8, Math.min(11, 93 * Math.abs(t - 0.31)))}
        fill={ink}
      />
      <circle cx={dolphin ? 75 : 56} cy={dolphin ? -21 : -12} r="3.4" fill={paper} />
      {!dolphin && <ellipse cx="38" cy="10" rx="13" ry="7" fill="#fb93a0" />}
    </g>
  )
}
function Fish({ x, y, s, t, blue = false }: { blue?: boolean } & Animal) {
  return (
    <g transform={block(x + 9 * wave(t), y + 8 * wave(t + 0.3), s, 5 * wave(t))}>
      <path
        d="M-58 0L-108 -42Q-90 -3 -106 41ZM-28 -24L-20 -49Q9 -51 23 -25M-30 23L-30 44Q6 43 16 24"
        transform={'rotate(' + 8 * wave(t, 2) + ' -58 0)'}
        fill={blue ? plum : brick}
      />
      <path d="M-74 0Q11 -77 73 0Q16 69 -74 0" fill={blue ? '#449ed0' : gold} />
      <path d="M-74 0Q11 28 73 0Q16 69 -74 0" fill={cream} />
      <path
        d="M15 -30Q-3 -7 12 16M-7 -31Q-25 -12 -14 13"
        stroke={blue ? mint : coral}
        strokeWidth="9"
        fill="none"
      />
      <circle cx="42" cy="-8" fill={ink} r="7" />
      <circle cx="44" cy="-10" fill={paper} r="2" />
    </g>
  )
}
function Air({ x, y, s, t }: { x: number; y: number; s: number; t: number }) {
  return (
    <g transform={block(x, y, s)}>
      <circle r="53" fill={paper} />
      <g transform={block(0, 0, 0.92 + 0.08 * wave(t, 2))}>
        <path d="M0 -37V-3M-15 8L0 -6L16 8" fill="none" stroke={brick} strokeWidth="7" />
        <path
          d="M-9 -17Q-22 -28 -34 7T-11 24Q-5 22 -9 -17M9 -17Q22 -28 34 7T11 24Q5 22 9 -17"
          fill={coral}
        />
        <path
          d="M-22 2Q-17 -11 -15 -9M22 2Q17 -11 15 -9"
          stroke={cream}
          fill="none"
          strokeWidth="4"
        />
      </g>
    </g>
  )
}
function Ocean({ step, t }: Shot) {
  const groups = step >= 3
  return (
    <g>
      <path
        fill="#a6edec"
        d="M24 198Q24 115 71 111Q98 110 142 130T236 130T331 130T427 130T523 130Q585 147 574 230Q560 342 453 357Q233 387 100 350Q26 328 24 198"
      />
      <path
        d="M59 301Q118 242 216 302T412 296Q522 232 553 288Q521 349 429 361Q260 382 117 356Q85 349 59 301"
        fill="#68d7dc"
      />
      {[55, 99, 157, 240, 307, 384, 443, 516, 546].map((x, i) => (
        <circle
          key={i}
          r={4 + 2 * (i % 4)}
          cx={x + 6 * wave(t + i * 0.13)}
          cy={321 - ((t + 0.137 * i) % 1) * 183}
          stroke={paper}
          strokeWidth="4"
          opacity={0.8}
          fill="none"
        />
      ))}
      {step === 0 && (
        <>
          <Whale x={281 + 20 * t} y={237} s={1.2} t={t} />
          <g transform={block(463, 78, 0.95, 4 * wave(t))}>
            <Sheet w={163} h={85} />
            <Fish x={11} y={-4} s={0.63} t={t} />
            <Mark x={79} y={-27} type="ask" s={1.36} />
          </g>
          <circle fill={paper} cx="412" cy="140" r="8" />
          <circle fill={paper} cx="390" cy="152" r="5" />
        </>
      )}
      {step === 1 && (
        <>
          <Whale x={243} y={229} s={0.97} t={t} />
          <Fish x={476 + 83 * (1 - enter(t, 0, 0.34))} y={107} s={0.95 * enter(t, 0, 0.31)} t={t} />
          <Fish
            x={480 + 122 * (1 - enter(t, 0.15, 0.31))}
            y={253}
            s={0.94 * enter(t, 0.14, 0.31)}
            t={t + 0.4}
            blue
          />
          <Mark x={316} y={88} s={1.09} type="plus" />
          <Mark x={461} y={180} s={0.89} type="plus" />
        </>
      )}
      {step === 2 && (
        <>
          <Whale x={275} y={226 - 25 * enter(t, 0, 0.31)} s={1.04} t={t} />
          <g
            transform={block(332, 119, 0.83 + 0.12 * wave(t, 2))}
            fill="none"
            stroke={jade}
            strokeWidth="7"
          >
            <path d="M0 0Q-3 -71 -37 -67M10 -10Q18 -57 37 -51" />
            <path d="M-10 -27Q-58 -79 -65 -34M9 0Q43 -41 54 -23" stroke={mint} />
          </g>
          <Air x={497} y={90} s={1.02 * enter(t, 0.1, 0.19)} t={t} />
          <Whale x={417 - 55 * enter(t, 0.2, 0.43)} y={310} s={0.49} t={t + 0.5} />
          <g transform={block(496, 256, enter(t, 0.34, 0.25))}>
            <circle r="41" fill={paper} />
            <path d="M0 -27Q-41 19 0 23Q40 19 0 -27" fill="#5794dc" />
            <path d="M-10 5Q-11 12 -4 14" stroke={paper} strokeWidth="5" fill="none" />
          </g>
        </>
      )}
      {groups && (
        <>
          <g strokeWidth="5" strokeDasharray="10 8" fill={paper} fillOpacity=".41">
            <rect x="36" y="55" width="311" height="299" rx="100" stroke={plum} />
            <rect x="377" y="69" width="190" height="278" rx="82" stroke={jade} />
          </g>
          <Whale x={213} y={177} s={0.69} t={t} />
          <Whale
            x={196 + 64 * (1 - enter(t, 0.06, 0.47))}
            y={282}
            s={step === 4 ? 0.61 : 0.38}
            dolphin={step === 4}
            t={t + 0.23}
          />
          <Fish x={487} y={153} s={0.76} t={t} />
          <Fish x={487} y={261} s={0.76} t={t + 0.34} blue />
          <Air x={191} y={62} s={0.7} t={t} />
          {step === 4 && <Mark x={313} y={249} s={1.15 * enter(t, 0.33, 0.22)} />}
        </>
      )}
    </g>
  )
}

// Trazos independientes de las fuentes instaladas. 山 = montaña, 是 = sí.
function Han({
  x = 0,
  y = 0,
  s = 1,
  reply = false,
}: {
  x?: number
  y?: number
  s?: number
  reply?: boolean
}) {
  return (
    <g transform={block(x, y, s)}>
      <path
        d={
          reply
            ? 'M-16 -7V-24H16V-7ZM-16 -16H15M-22 -1H22M0 0V19M0 9H17M-11 6Q-12 17 -23 23M-13 11Q-6 23 23 22'
            : 'M0 -25V16M-21 -12V22M-21 17H21M21 -12V22'
        }
        stroke={reply ? jade : plum}
        strokeWidth={reply ? 4 : 6}
        fill="none"
      />
    </g>
  )
}
function Token({
  reply = false,
  x,
  y,
  a = 0,
  s = 1,
}: {
  reply?: boolean
  x: number
  y: number
  a?: number
  s?: number
}) {
  return (
    <g transform={block(x, y, s, a)}>
      <Sheet w={113} h={82}>
        <Han x={reply ? 0 : -18} s={1.16} reply={reply} />
        {!reply && <Mark x={27} s={0.72} type="ask" />}
      </Sheet>
    </g>
  )
}
function Manual({ t, x, y, s = 1 }: { t: number; x: number; y: number; s?: number }) {
  return (
    <g transform={block(x, y, s)}>
      <path fill={plum} d="M-125 -67H125V71H-125Z" />
      <path fill={cream} d="M-117 -74Q-55 -93 0 -63Q55 -93 117 -74V60Q56 49 0 72Q-54 49 -117 60Z" />
      <path
        fill="none"
        stroke={lilac}
        strokeWidth="5"
        d="M0 -60V64M-96 -49H-34M24 -49H85M-96 33H-38M26 33H89"
      />
      <rect x="-106" y="-32" width={212 * enter(t, 0.03, 0.43)} height="52" rx="7" fill="#ffe09c" />
      <Han x={-68} y={-8} s={0.85} />
      <Han x={67} y={-8} s={0.85} reply />
      <path d="M-20 -7H20M8 -18L20 -7L8 4" stroke={ink} strokeWidth="6" fill="none" />
      <path d="M78 30H93V86L85 80L78 86Z" fill={coral} />
    </g>
  )
}
function Mountains({ t }: { t: number }) {
  return (
    <g>
      <circle r="83" fill="#a0ece0" />
      <circle fill={gold} cx="37" cy={-39 + 5 * wave(t)} r={19} />
      <path d="M-90 43L-17 -63L14 -11L45 -39L91 43Z" fill={plum} />
      <path d="M-90 43L-17 -63L-26 1L-5 43Z" fill={violet} />
      <path d="M-48 -17L-17 -63L9 -20L-11 -28L-17 -13L-26 -27Z" fill={paper} />
      <path d="M-90 43Q-62 15 -12 29Q42 -3 91 43Q-11 93 -90 43Z" fill={jade} />
      <path
        d="M-87 -43H-55M31 -11H86"
        fill="none"
        stroke={paper}
        strokeWidth="7"
        transform={block(wave(t) * 8, 0)}
      />
    </g>
  )
}
function Symbols({ step, t }: Shot) {
  if (step === 4)
    return (
      <g>
        <g transform={block(163, 197, 1, -3)}>
          <Sheet w={234} h={279} />
          <Han x={-55} y={-66} s={1.35} />
          <Han x={59} y={-66} s={1.35} reply />
          <path d="M-10 -66H13M5 -75L14 -66L5 -57" fill="none" stroke={ink} strokeWidth="5" />
          <Manual x={0} y={56} s={0.8} t={t} />
        </g>
        <g transform={block(440, 197, 1, 3)}>
          <Sheet w={234} h={279} />
          <Han y={-80} s={1.16} />
          <g transform={block(0, 36, enter(t, 0.1, 0.32))}>
            <Mountains t={t} />
          </g>
        </g>
        <circle cx={300} cy={192} r="37" fill={ink} />
        <path
          d="M283 186H317M283 198H317M309 173L291 211"
          fill="none"
          stroke={paper}
          strokeWidth="6"
        />
      </g>
    )
  const shift = enter(t, 0, 0.58)
  return (
    <g>
      <rect x="120" y="44" width="358" height="309" rx="17" fill={plum} />
      <rect x="139" y="65" width="320" height="271" fill={lilac} rx="6" />
      <path fill={mist} d="M140 189L274 65H438L140 334Z" />
      <path fill={plum} d="M87 35H513V55H87M87 337H513V357H87" />
      <path stroke={ink} strokeWidth="17" d="M126 157V259M471 157V259" />
      <path d="M195 307V182Q193 165 216 165H367Q404 165 401 186V307Z" fill={violet} />
      <StudentAt
        who="operador"
        x={300}
        y={213}
        s={1.11}
        tilt={step === 0 ? -12 : step === 1 ? 13 : step === 3 ? -8 : 3}
        t={t}
        smile={step === 2}
      />
      <rect x="137" y="288" width="324" height="49" fill={plum} />
      <rect x="137" y="280" width="324" height="15" fill={ink} />
      {step === 0 && (
        <>
          <path
            d="M36 203H141M127 189L141 203L127 217"
            stroke={violet}
            strokeWidth="9"
            fill="none"
          />
          <Token x={66 + 125 * shift} y={192 + 19 * shift} a={-9 + 17 * shift} />
          <Mark type="ask" x={411} y={103 + wave(t) * 6} s={1.21} />
          <Book x={331} y={276} />
        </>
      )}
      {step === 1 && (
        <>
          <Token x={109} y={172} a={-9} s={1.11} />
          <Manual x={300} y={272} t={t} s={1.14} />
          <Token x={489} y={169} s={1.1 * enter(t, 0.3, 0.22)} a={10} reply />
        </>
      )}
      {step === 2 && (
        <>
          <Manual x={272} y={276} s={0.92} t={1} />
          <path
            d="M375 208H460M445 195L460 208L445 221"
            fill="none"
            strokeWidth="9"
            stroke={jade}
          />
          <Token x={366 + 143 * shift} y={211 - 27 * shift} a={8 * shift} reply />
          <Mark x={511} y={99} s={1.34 * enter(t, 0.4, 0.26)} />
          <Spark x={433} y={125} t={t} c={gold} r={15} />
        </>
      )}
      {step === 3 && (
        <>
          <Token x={105} y={184} a={-8} />
          <Manual x={294} y={284} s={0.85} t={1} />
          <circle r="6" fill={paper} cx="367" cy="160" />
          <circle fill={paper} cx="388" cy="146" r="9" />
          <g transform={block(462, 105 + 6 * wave(t), 0.96 + 0.04 * wave(t, 2))}>
            <circle r="66" fill={paper} />
            <Mark s={1.87} type="ask" />
          </g>
          <Token x={478} y={252} reply a={9} s={0.88} />
        </>
      )}
    </g>
  )
}
export default function ScenesA({ id, step, t }: Shot & { id: number }) {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      {id === 1 ? (
        <Sleep step={step} t={t} />
      ) : id === 2 ? (
        <News step={step} t={t} />
      ) : id === 3 ? (
        <Ocean step={step} t={t} />
      ) : (
        <Symbols step={step} t={t} />
      )}
    </g>
  )
}
