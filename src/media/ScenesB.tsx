import type { ReactNode } from 'react'

type Frame = { id: number; step: number; t: number }
type Moment = Omit<Frame, 'id'>
const ink = '#202051',
  shadow = '#433292',
  purple = '#6946ed',
  lavender = '#afa0ff',
  mint = '#56d9bd',
  teal = '#087d78',
  honey = '#ffbf41',
  coral = '#ff705f',
  white = '#fffdf8'
const tan = '#ffbd89',
  blush = '#eb8569',
  hazel = '#c87850'
const smooth = (t: number, start = 0, end = 1) => {
  const s = Math.max(0, Math.min(1, (t - start) / (end - start)))
  return s * s * (3 - 2 * s)
}
const arc = (t: number) => Math.sin(Math.PI * t)
const between = (a: number, b: number, p: number) => a + (b - a) * p

function Star({
  x,
  y,
  s = 1,
  color = honey,
}: {
  x: number
  y: number
  s?: number
  color?: string
}) {
  return (
    <path
      d="M0 -16 Q1 -1 13 0 Q1 1 0 16 Q-2 1 -13 0 Q-2 -1 0 -16"
      transform={`translate(${x} ${y}) scale(${s})`}
      fill={color}
    />
  )
}
function Stroke({
  d,
  w = 3,
  color = ink,
  dash,
}: {
  d: string
  w?: number
  color?: string
  dash?: string
}) {
  return <path d={d} stroke={color} strokeWidth={w} fill="none" strokeDasharray={dash} />
}
function Sign({
  x,
  y,
  size = 24,
  color = ink,
  children,
}: {
  x: number
  y: number
  size?: number
  color?: string
  children: ReactNode
}) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      textAnchor="middle"
      fontFamily="Arial"
      fill={color}
      fontWeight={700}
    >
      {children}
    </text>
  )
}
function Tick({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="21" fill={teal} />
      <Stroke d="M-9 0 -3 7 11 -8" color={white} w={5} />
    </g>
  )
}
function Beam({
  x,
  y,
  k = 1,
  color = honey,
}: {
  x: number
  y: number
  k?: number
  color?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <Stroke d="M-20 -5 -31 -18 M0 -13 0 -32 M19 -6 33 -18" color={color} w={5} />
    </g>
  )
}

// Retratos de tres cuartos. El giro, los párpados y las cejas responden al relato.
type Character = 'child' | 'adult' | 'sofia' | 'peer' | 'scientist'
function Face({
  name,
  x,
  y,
  k = 1,
  mirror = false,
  angle = 0,
  t,
  worried = false,
  gaze = 0,
}: {
  name: Character
  x: number
  y: number
  k?: number
  mirror?: boolean
  angle?: number
  t: number
  worried?: boolean
  gaze?: number
}) {
  const kid = name === 'child',
    glasses = name === 'scientist' || name === 'peer'
  const skin = name === 'peer' ? hazel : tan
  const hair = name === 'adult' ? '#603352' : ink
  const blink = 1 - 0.96 * Math.exp(-((t - 0.47) ** 2) / 0.0004)
  return (
    <g transform={`translate(${x} ${y}) scale(${mirror ? -k : k} ${k}) rotate(${angle})`}>
      {name === 'sofia' && (
        <>
          <path
            fill={hair}
            d="M-42 -37 Q-59 -14 -63 38 Q-65 63 -81 64 Q-42 87 29 63 Q44 53 42 1Z"
          />
          <circle cx="-42" cy="-43" r="28" fill={hair} />
          <Stroke d="M-55 -49 Q-51 -61 -37 -59" w={5} color={shadow} />
          <Stroke d="M-59 -24 Q-37 -33 -31 -52" w={6} color={coral} />
        </>
      )}
      {name === 'adult' && (
        <g fill={hair}>
          <circle cx="-36" cy="-42" r="25" />
          <circle cx="-20" cy="-15" r="42" />
          <path d="M-60 -13Q-67 51 -36 52L10 -10Z" />
          <Stroke d="M-48 -28 Q-33 -24 -23 -45" color={mint} w={7} />
        </g>
      )}
      {glasses && (
        <g fill={hair}>
          {[-40, -22, -3, 16, 33].map((u, i) => (
            <circle key={u} cx={u} cy={-26 - 17 * arc(i / 4)} r="22" />
          ))}
        </g>
      )}
      <path
        fill={skin}
        d="M-45 -4C-45 -60 32 -60 43 -24L45 -5L52 6Q55 12 46 12C45 49 7 52 -17 36Q-40 24 -45 -4Z"
      />
      <path
        fill={skin === tan ? blush : '#a34b39'}
        opacity=".45"
        d="M-22 -19 Q-26 30 14 45 Q-36 46 -39 -6Z"
      />
      {kid ? (
        <g fill={ink}>
          <path d="M-30 9Q-58 -5 -43 -34C-30 -65 0 -53 23 -56Q46 -60 47 -36Q33 -14 12 -26Q7 -15 -8 -22L-20 -10L-19 5Z" />
          <path d="M-8 -48Q0 -69 20 -67Q7 -59 7 -49M-4 -51Q-8 -67 -22 -65Q-17 -59 -17 -48" />
          <Stroke d="M-33 -32 Q-18 -47 -6 -42" w={6} color="#4b4880" />
        </g>
      ) : (
        <g fill={hair}>
          <path d="M-30 19Q-62 -11 -42 -39C-20 -66 40 -58 46 -22Q26 -17 9 -36Q7 -16 -17 -10L-23 9Z" />
          <Stroke
            d="M-37 -23Q-29 -37 -18 -40"
            w={5}
            color={name === 'adult' ? '#98526d' : '#4b4880'}
          />
        </g>
      )}
      <circle cx="-30" cy="7" r={kid ? 14 : 11} fill={skin} />
      <Stroke
        d="M-34 8Q-31 2 -26 9 M24 1 27 10 22 10"
        color={skin === tan ? '#cd6956' : '#873e36'}
        w={2.3}
      />
      {!kid && !glasses && (
        <circle cx="-30" cy="19" r="7" stroke={honey} fill="none" strokeWidth="4" />
      )}
      <ellipse cx="-3" cy="15" rx={kid ? 12 : 9} ry="5" fill="#f55c55" opacity=".4" />
      <Stroke
        d={worried ? 'M-1 -13 9 -18 M33 -18 41 -13' : 'M-2 -14Q4 -18 10 -14 M33 -14Q38 -17 42 -14'}
        w={3.5}
      />
      {[6, 37].map((u) => (
        <ellipse
          key={u}
          fill={ink}
          cx={u + gaze}
          cy={0}
          rx={kid ? 4.4 : 3}
          ry={(kid ? 6 : 5) * blink}
        />
      ))}
      {glasses && (
        <g fill="none" stroke={ink} strokeWidth="3">
          <circle cx="6" r="15" />
          <circle cx="37" r="13" />
          <path d="M-9 -3L-24 -5M21 -1H24" />
        </g>
      )}
      <Stroke d={worried ? 'M13 24 Q20 19 28 23' : 'M12 19 Q20 30 30 19'} w={3.4} />
    </g>
  )
}
function Ball({ x, y, k = 1, spin = 0 }: { x: number; y: number; k?: number; spin?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${spin})`}>
      <circle r="39" fill="#d84b4d" />
      <circle cx="-2" cy="-3" r="36" fill={coral} />
      <path d="M-38 -7Q-14 -23 35 -16A39 39 0 0 1 39 -2Q-6 -9 -38 9Z" fill={white} />
      <path d="M-23 -31Q4 -25 9 38A39 39 0 0 0 20 33Q21 -25 -12 -37Z" fill={honey} />
      <ellipse cx="-8" cy="-25" rx="9" ry="4" fill="#fff" opacity=".7" />
    </g>
  )
}
function Pointing({ step, t }: Moment) {
  const p = smooth(t, 0.12, 0.72),
    breathe = arc(t)
  const reach =
    step === 0
      ? arc(Math.min(t * 1.1, 1)) * 0.84 + 0.16
      : step === 1
        ? 1
        : step === 2
          ? 1 - 0.36 * p
          : 0.47 + 0.53 * p
  const indicate = step >= 3
  const dx = between(211, 252, reach),
    dy = indicate ? between(214, 172, reach) : between(257, 234, reach)
  const handed = step === 2 ? p : 0
  const bx = indicate ? 338 : between(330, 248, handed),
    by = indicate ? 134 : between(263, 285, handed) - 23 * arc(handed)
  const mother = step === 0 ? 0 : step === 1 ? p : 1
  const wristX = step === 2 ? bx + 36 : 424 - 32 * mother
  const wristY = step === 2 ? by + 4 : 248 - 13 * mother
  const show = step === 1 || step === 4
  return (
    <g>
      <path fill="#d7d1ff" d="M37 285C11 170 57 106 172 123S276 20 425 48 572 216 556 288Z" />
      <ellipse cx="303" cy="318" rx="268" ry="43" fill="#c0b6fa" />
      <ellipse cx="302" cy="313" rx="256" ry="39" fill={white} />
      <ellipse cx="299" cy="313" rx="225" ry="30" fill="#d4f4ea" />
      <g transform="translate(74 62) rotate(-7)">
        <rect x="-25" y="-27" width="57" height="68" rx="7" fill={ink} />
        <rect x="-21" y="-25" width="49" height="59" rx="5" fill={white} />
        <circle cy="-4" r="12" cx="10" fill={honey} />
        <path d="M-17 26L-4 6L7 20L16 8L24 26Z" fill={mint} />
      </g>
      {indicate && (
        <g>
          <rect x="287" y="171" width="106" height="10" rx="5" fill={purple} />
          <path fill={shadow} d="M302 181L315 195L315 181M369 181L358 195V181" />
        </g>
      )}
      <g transform={`rotate(${-5 * mother} 452 285)`}>
        <path d="M406 232Q375 241 367 283L459 308Q514 311 513 277L499 233Z" fill={ink} />
        <path
          d="M461 143Q495 122 517 173L535 258Q478 282 417 246L426 184Q430 149 461 143"
          fill={purple}
        />
        <path d="M445 146L472 125L490 158Q470 194 445 146" fill={tan} />
        <path d="M489 174L510 233L462 253L518 267L532 243Z" fill={shadow} />
        <path
          d="M483 214Q427 194 403 240L365 300Q352 336 399 333L489 323Q525 321 533 286L527 253Z"
          fill={ink}
        />
        <Stroke d="M488 291Q452 272 414 288" color="#51468c" w={7} />
        <path d="M468 168L487 179L460 187Z" fill={lavender} />
        <Face
          name="adult"
          x={458 - 4 * mother}
          y={107 + breathe * 2}
          mirror
          angle={step === 2 ? 20 : 12 * mother}
          t={t}
        />
      </g>
      <Stroke d={`M453 187Q452 270 ${wristX} ${wristY}`} w={25} color={tan} />
      <Stroke
        d={`M457 182Q463 224 ${between(434, wristX, 0.38)} ${wristY + 7}`}
        color={purple}
        w={38}
      />
      <ellipse cx={wristX} cy={wristY} rx="17" ry="13" fill={tan} />
      <Stroke d={`M${wristX + 3} ${wristY}l-8 -12`} color={tan} w={9} />
      <path
        fill={teal}
        d="M95 282Q74 314 116 330L196 333Q217 333 200 309L153 304L186 285L183 261Z"
      />
      <path d="M183 279Q221 261 226 288L220 310L165 318L145 292Z" fill={mint} />
      <path d="M193 310Q214 302 221 314Q226 335 215 337L197 337Z" fill={honey} />
      <path
        fill={honey}
        d="M126 193Q103 198 97 226L85 285Q132 303 188 280L179 218Q169 198 149 195Z"
      />
      <path d="M89 268Q140 285 184 259L186 271Q125 294 87 279Z" fill={white} />
      <Stroke d="M110 220Q78 256 81 299" color={tan} w={21} />
      <Stroke d="M111 216L91 249" color="#ed8e2e" w={30} />
      <ellipse cx="84" cy="306" rx="18" ry="10" fill={tan} />
      <Face
        name="child"
        x={131 + reach * 9}
        y={163 + 4 * breathe}
        angle={indicate ? -14 : step === 2 ? 11 : 3}
        t={t + 0.17}
        k={1.13}
        worried={step === 0}
        gaze={1}
      />
      <Stroke d={`M163 226Q191 ${dy + 6} ${dx} ${dy}`} color={tan} w={21} />
      <Stroke d={`M163 227L195 ${between(227, dy, 0.37)}`} color={honey} w={33} />
      <g transform={`translate(${dx} ${dy}) rotate(${indicate ? -23 : -6})`}>
        <ellipse rx="16" ry="12" fill={tan} />
        <Stroke
          d={indicate ? 'M6 -5H37 M-3 -5L2 -12' : 'M4 -5L22 -11M5 0L26 -2M5 6L23 8M-4 -5L-1 -16'}
          w={8}
          color={tan}
        />
      </g>
      {!indicate && <ellipse cx={bx} cy={by + 41} rx="38" ry="7" fill={ink} opacity=".16" />}
      <Ball x={bx} y={by} spin={-handed * 98 + 5} />
      {step === 0 && (
        <g opacity={reach}>
          <Stroke d="M274 206l9 -14M286 215l14 -6M259 201l-2 -13" color={coral} w={5} />
        </g>
      )}
      {step === 2 && (
        <g opacity={arc(p)}>
          <Stroke d="M327 177Q291 185 270 209M269 193L268 210L287 206" color={purple} w={5} />
        </g>
      )}
      {indicate && (
        <g opacity={p}>
          <Stroke
            d="M294 148L302 144M303 98L296 85M333 82L335 69M367 91L377 80"
            color={teal}
            w={5}
          />
        </g>
      )}
      {show && (
        <g transform={`translate(${step === 1 ? 306 : 231} 83) scale(${smooth(t, 0.07, 0.48)})`}>
          <path d={step === 1 ? 'M35 18L83 47L50 1Z' : 'M-14 23L-68 55L-39 10Z'} fill={white} />
          <rect x="-54" y="-41" width="111" height="84" rx="32" fill={white} />
          <Ball x={-1} y={0} k={0.68} />
          {step === 4 && <Tick x={39} y={22} s={0.8} />}
        </g>
      )}
      <Star x={195} y={50} s={0.8 + breathe * 0.2} />
      <Star x={557} y={148} color={mint} s={0.8} />
    </g>
  )
}

function Planet({ x, y, k = 1, t }: { x: number; y: number; k?: number; t: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${-24 + arc(t) * 8})`}>
      <circle r="21" fill="#df4d59" />
      <circle cx="-2" cy="-3" r="18" fill={coral} />
      <path
        d="M-18 -10Q-4 -7 15 -14L19 -8Q-2 -1 -21 -4ZM-18 11Q1 14 21 2L19 9Q9 17 -13 17Z"
        fill="#ffad75"
      />
      <ellipse cx="-5" cy="-15" rx="6" ry="3" fill="#ffde9d" />
    </g>
  )
}
function Sun({ t }: { t: number }) {
  return (
    <g transform={`rotate(${t * 30})`}>
      <circle r="49" fill={honey} opacity=".1" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30})`}
          d="M0 -37V-44"
          stroke={honey}
          strokeWidth="4"
        />
      ))}
      <circle r="31" fill="#f89435" />
      <circle cx="-3" cy="-3" r="28" fill={honey} />
      <Stroke d="M-19 -8Q-14 -19 -4 -20" w={6} color="#fff29f" />
    </g>
  )
}
function Telescope({ angle, k = 1 }: { angle: number; k?: number }) {
  return (
    <g transform={`translate(296 294) scale(${k})`}>
      <Stroke d="M-48 75L0 0L48 75M0 0V72" w={11} />
      <Stroke d="M-31 51H31" w={6} color={shadow} />
      <g transform={`rotate(${angle})`}>
        <rect x="-92" y="-13" width="79" height="26" rx="8" fill={lavender} />
        <rect x="-95" y="-17" width="17" height="34" rx="6" fill={purple} />
        <rect x="-56" y="-22" width="75" height="44" rx="5" fill={purple} />
        <rect x="-22" y="-29" width="115" height="58" rx="8" fill={white} />
        <path d="M-22 11H92V29H-14Q-22 29 -22 21" fill="#c0b7fb" />
        <rect x="65" y="-34" width="28" height="68" rx="7" fill={purple} />
        <ellipse cx="92" rx="10" ry="32" fill={mint} stroke={ink} strokeWidth="5" />
        <rect x="11" y="-29" width="11" height="58" fill={honey} />
      </g>
      <circle r="21" fill={ink} />
      <circle r="13" fill={lavender} />
      <circle r="6" fill={purple} />
    </g>
  )
}
function Orbit({ step, t }: Moment) {
  const p = smooth(t, 0.08, 0.7),
    shake = arc(t)
  const theta = step === 0 ? between(2.72, 5.62, smooth(t, 0, 0.9)) : 5.62
  const px = Math.cos(theta) * 147,
    py = Math.sin(theta) * 74
  const unexpected = step === 1 ? p : step > 1 ? 1 : 0
  const ax = between(px, 160, unexpected),
    ay = between(py, 20, unexpected)
  const compare = step === 4
  const repeat = step === 2 ? Math.sin(t * 4 * Math.PI) * shake : 0
  return (
    <g>
      <rect x="35" y="35" width="530" height="279" rx="44" fill={lavender} />
      <rect x="35" y="24" width="530" height="278" rx="44" fill={ink} />
      <path d="M39 186Q181 12 307 58T565 147V225Q414 106 288 138T35 245Z" fill="#29255f" />
      {Array.from({ length: 50 }, (_, i) => (
        <circle
          key={i}
          cx={60 + ((i * 173) % 482)}
          cy={48 + ((i * 73) % 230)}
          r={i % 3 === 0 ? 2 : 1.5}
          fill={white}
          opacity={0.36 + 0.48 * arc((t + i * 0.31) % 1)}
        />
      ))}
      {[
        [71, 93],
        [167, 65],
        [516, 203],
        [507, 59],
        [386, 251],
      ].map(([x, y], i) => (
        <Star
          key={i}
          x={x}
          y={y}
          color={i % 2 ? lavender : mint}
          s={0.45 + 0.29 * arc((t + i * 0.36) % 1)}
        />
      ))}
      {compare ? (
        <g>
          {[0, 1].map((i) => (
            <g
              key={i}
              transform={`translate(${166 + 268 * i} 145) scale(.66) rotate(-12)`}
              opacity={i ? smooth(t, 0.26, 0.6) : 1}
            >
              <ellipse
                rx="147"
                ry="74"
                stroke={lavender}
                strokeDasharray="9 10"
                strokeWidth={5}
                fill="none"
              />
              {i === 1 && (
                <ellipse
                  rx="167"
                  ry="107"
                  transform="rotate(32)"
                  stroke={mint}
                  fill="none"
                  strokeWidth={6}
                />
              )}
              <Sun t={t} />
              <Planet x={i ? 136 : px} y={i ? 98 : py} k={1.2} t={t} />
            </g>
          ))}
          <Stroke d="M300 59V205" color={lavender} dash="4 9" />
          <g transform={`translate(300 135) scale(${0.95 + 0.1 * shake})`}>
            <circle r="29" fill={honey} />
            <Sign x={0} y={15} size={43}>
              ?
            </Sign>
          </g>
        </g>
      ) : (
        <g transform="translate(285 155) rotate(-12)">
          <ellipse
            rx="147"
            ry="74"
            stroke={lavender}
            strokeDasharray="8 10"
            strokeWidth={3.5}
            fill="none"
          />
          <Sun t={t} />
          <g opacity={unexpected}>
            <Stroke d={`M${px} ${py} L${ax} ${ay}`} w={3} dash="5 7" color={coral} />
            <circle
              cx={px}
              cy={py}
              r="22"
              stroke={white}
              strokeDasharray="5 6"
              strokeWidth={3}
              fill={ink}
            />
            <Stroke d={`M${px - 7} ${py}h14 M${px} ${py - 7}v14`} w={3} color={white} />
          </g>
          {step === 3 &&
            [
              [-124, -40, -139, -96],
              [-84, 61, -147, 65],
              [16, -74, 64, -98],
            ].map(([x, y, a, b], i) => (
              <g key={i} opacity={smooth(t, 0.03 + 0.17 * i, 0.28 + 0.17 * i)}>
                <Stroke d={`M${x} ${y} L${a} ${b}`} w={3} dash="4 7" color={coral} />
                <circle cx={x} cy={y} r="10" stroke={white} strokeWidth="3" fill={ink} />
                <Planet x={a} y={b} t={t} k={0.73} />
              </g>
            ))}
          <Planet x={ax} y={ay} t={t} />
          {step === 1 && (
            <g opacity={p}>
              <Beam x={ax + 5} y={ay - 24} color={honey} k={0.77} />
            </g>
          )}
          {step === 2 && (
            <g transform={`translate(${ax + 19 * repeat} ${ay + 13 * repeat}) rotate(12)`}>
              <circle r="37" stroke={mint} fill="none" strokeWidth="3" />
              <Stroke d="M0 -46V-27M-46 0H-27M27 0H46M0 27V46" w={4} color={mint} />
            </g>
          )}
        </g>
      )}
      <ellipse cx="300" cy="370" rx="252" ry="12" fill="#c9bcfa" />
      <path d="M42 364Q45 294 107 296Q165 299 162 364Z" fill={teal} />
      <path d="M86 296L103 325L125 296Z" fill={white} />
      <Face
        name="scientist"
        x={104}
        y={264 + shake * 3}
        k={1.03}
        angle={-15 - 7 * unexpected}
        t={t}
        worried={step === 1 || step === 3}
      />
      <path d="M445 364Q441 298 503 290Q561 299 565 364Z" fill={purple} />
      <path d="M472 308L498 341L518 303" fill={lavender} />
      <Face
        name="peer"
        x={501}
        y={258 - 5 * shake}
        mirror
        k={1.1}
        angle={-20 + shake * 6}
        t={t + 0.19}
        worried={step === 3}
      />
      <g transform={`translate(166 326) rotate(${13 - 6 * shake})`}>
        <rect x="-22" y="-34" width="53" height="71" rx="5" fill={shadow} />
        <rect x="-18" y="-30" width="45" height="61" rx="2" fill={white} />
        <Stroke d="M-6 -11H16M-6 0H16M-6 11H10" color={lavender} />
        <rect x="-6" y="-37" width="21" height="11" rx="2" fill={honey} />
        <circle cx="-19" cy="18" r="11" fill={tan} />
      </g>
      <Telescope angle={step === 0 ? -17 - 12 * p : step === 2 ? -29 + 11 * repeat : -29} />
      {step === 2 && (
        <g opacity={p}>
          <Tick x={360} y={338} />
        </g>
      )}
      {step === 3 &&
        [149, 448].map((x, i) => (
          <g
            key={i}
            transform={`translate(${x} 195) scale(${smooth(t, 0.15 + i * 0.25, 0.45 + i * 0.25)})`}
          >
            <circle r="22" fill={honey} />
            <Sign x={0} y={11} size={34}>
              ?
            </Sign>
          </g>
        ))}
    </g>
  )
}

function Books() {
  return (
    <g transform="translate(458 326)">
      {[-3, 5, -1].map((a, i) => (
        <g key={i} transform={`translate(${10 - i * 10} ${-i * 21}) rotate(${a})`}>
          <rect x="-49" y="-10" width="101" height="21" rx="7" fill={[purple, mint, coral][i]} />
          <path d="M52 -6H-35Q-42 0 -35 6H52Z" fill={white} />
          <path d="M17 -1H27V17L22 12L17 17Z" fill={honey} />
        </g>
      ))}
      <rect x="-33" y="-104" width="61" height="50" rx="9" fill={honey} />
      <Stroke d="M27 -95Q58 -96 45 -77Q38 -69 27 -73" w={8} color={honey} />
      <path fill={white} d="M-3 -64C-40 -89 -6 -98 -3 -81C5 -95 33 -86 -3 -64" />
      <ellipse cx="-3" cy="-102" rx="30" ry="5" fill="#ab553a" />
    </g>
  )
}
function Sequence({ step, t }: Moment) {
  const numbers = step === 0 ? [2, 4, 6, 8] : step === 4 ? [3, 9, 27, 81] : [2, 6, 18, 54]
  const clues =
    step === 0
      ? ['+2', '+2', '+2']
      : step === 1
        ? ['+4', '+12']
        : step === 2
          ? ['× ?', '× ?']
          : ['× 3', '× 3', '× 3']
  const assist = step === 2 || step === 3
  const reveal = step === 1 || step === 2 ? 0 : smooth(t, 0.46, 0.71)
  const see = step === 2 ? smooth(t, 0, 0.37) : 1
  const puzzled = step === 1 || step === 2
  const scribble = Math.sin(t * Math.PI * 10) * arc(t)
  const progress = smooth(t, 0.05, 0.76)
  return (
    <g>
      <path
        d="M62 345Q20 294 58 167C80 73 223 168 319 143Q555 56 567 247Q585 326 527 345Z"
        fill="#d9d3ff"
      />
      <rect x="62" y="26" width="480" height="156" fill="#b8aff1" rx="30" />
      <rect x="58" y="20" width="484" height="154" fill={ink} rx="30" />
      {numbers.map((n, i) => {
        const x = 120 + i * 120,
          y = 115
        return (
          <g key={i}>
            {i < 3 && <Stroke d={`M${x + 46} ${y}h26 m-9 -8l9 8 -9 8`} color={lavender} w={4} />}
            <g transform={`translate(${x} ${y}) scale(${i === 3 ? 1 + 0.15 * arc(reveal) : 1})`}>
              <rect
                x="-36"
                y="-33"
                width="72"
                height="69"
                rx="17"
                fill={i === 3 && reveal > 0.5 ? mint : i < 3 ? white : shadow}
                stroke={i === 3 && reveal <= 0.5 ? lavender : 'none'}
                strokeDasharray="6 8"
                strokeWidth="3"
              />
              {i === 3 && (
                <g opacity={1 - reveal}>
                  <Sign x={0} y={17} size={46} color={white}>
                    ?
                  </Sign>
                </g>
              )}
              <g opacity={i === 3 ? reveal : 1}>
                <Sign x={0} y={17} size={46}>
                  {n}
                </Sign>
              </g>
            </g>
          </g>
        )
      })}
      {clues.map((c, i) => {
        const color = step === 1 ? coral : step === 2 ? honey : mint
        const progress = smooth(t, i * 0.14, 0.27 + i * 0.14)
        return (
          <g
            key={i}
            transform={`translate(${180 + i * 120} ${6 - 6 * progress})`}
            opacity={progress}
          >
            <Stroke
              d="M-55 69Q-47 52 -33 52M33 52Q49 52 55 69M45 66 55 69 58 59"
              color={color}
              w={3.3}
            />
            <Sign x={0} y={62} size={27} color={color}>
              {c}
            </Sign>
          </g>
        )
      })}
      <g opacity={reveal}>
        <Tick x={520} y={143} s={1.05} />
      </g>
      <Star x={31} y={135} color={purple} s={0.85 + 0.25 * arc(t)} />
      <Star x={568} y={94} s={1.2 - 0.26 * arc(t)} />
      <path d="M60 344Q58 258 127 266Q199 253 219 344Z" fill={purple} />
      <path d="M106 264Q103 304 143 297Q169 294 159 267" fill={tan} />
      <Face
        name="sofia"
        x={145 + 6 * progress}
        y={234 + 5 * arc(t)}
        k={0.98}
        angle={step === 2 ? -14 * see : puzzled ? -18 : 13 - 24 * reveal}
        t={t}
        worried={puzzled}
      />
      <path d="M99 305L134 338L64 338L80 303Z" fill={shadow} />
      <Stroke d="M95 297Q71 322 106 335" color={purple} w={34} />
      <Stroke d="M102 330L146 340" color={tan} w={22} />
      <Stroke d="M169 295Q185 328 208 325" color={purple} w={37} />
      {assist && (
        <g opacity={see} transform={`translate(${48 * (1 - see)} 0)`}>
          <path d="M401 342Q384 266 457 268Q537 266 544 342Z" fill={teal} />
          <path d="M449 265L476 293L496 263Z" fill={hazel} />
          <path
            d="M426 284L449 271L475 293L450 306ZM497 270L473 293L496 306L512 279Z"
            fill={white}
          />
          <Face
            name="peer"
            x={470}
            y={229 + arc(t) * 4}
            angle={6 * arc(t)}
            mirror
            k={0.92}
            t={t + 0.18}
          />
          <Stroke d="M427 300Q392 334 377 312" color={teal} w={36} />
          <g transform={`rotate(${step === 2 ? -35 * (1 - see) : -49 * progress} 379 313)`}>
            <Stroke d="M377 312L351 233" color={hazel} w={24} />
            <ellipse
              cx="348"
              cy="222"
              rx="15"
              ry="22"
              fill={hazel}
              transform="rotate(-19 348 222)"
            />
            <Stroke d="M344 222L328 184M352 229L362 213" color={hazel} w={10} />
          </g>
          <Stroke d="M500 318L512 339H465" w={25} color={hazel} />
        </g>
      )}
      <rect x="20" y="336" width="560" height="32" rx="16" fill={shadow} />
      <rect x="20" y="333" width="560" height="21" rx="10" fill={purple} />
      <g>
        <path
          d="M118 363L152 322Q196 318 243 324Q288 319 337 322L365 363L244 369Z"
          fill="#beb3fb"
        />
        <path
          d="M118 358L152 317Q196 312 243 320Q288 313 337 317L365 358Q289 352 244 363Q173 353 118 358Z"
          fill={white}
        />
        <Stroke d="M243 323L244 360M277 331H324M278 341H309" color="#c7c3ed" />
        <Stroke d={`M160 345H${168 + 54 * progress}`} color={purple} w={4} />
        <g transform={`translate(${168 + 54 * progress} ${344 + 2 * scribble})`}>
          <path d="M-18 -86L-4 -89L12 -18L0 0L-5 -15Z" fill={honey} />
          <path d="M-18 -86L-4 -89L-2 -79L-16 -76Z" fill={coral} />
          <path d="M-5 -15L12 -18L0 0Z" fill={ink} />
          <Stroke d="M-15 -71L-1 -74" color={white} w={4} />
        </g>
        <Stroke d={`M204 320L${170 + 54 * progress} 316`} color={tan} w={21} />
        <ellipse cx={171 + 54 * progress} cy={315 + scribble * 2} rx="16" ry="14" fill={tan} />
        <Stroke d={`M${173 + 54 * progress} 311l9 2`} color={blush} />
        <ellipse cx="147" cy="340" rx="19" ry="10" fill={tan} />
      </g>
      {!assist && <Books />}
      {step === 1 && (
        <g transform={`translate(264 226) scale(${progress})`}>
          <path
            d="M-41 -27H32Q47 -27 47 -6V9Q47 26 32 26H-21L-60 38L-46 17Q-52 11 -52 0V-13Q-52 -27 -41 -27"
            fill={white}
          />
          <Sign x={-3} y={12} size={36} color={ink}>
            + ?
          </Sign>
        </g>
      )}
      {!puzzled && (
        <g transform={`translate(279 228) scale(${reveal})`}>
          <circle r="39" fill={white} />
          <path d="M-27 6L-64 33L-20 29Z" fill={white} />
          <Sign x={0} y={14} size={42} color={teal}>
            {numbers[3]}
          </Sign>
          <Beam x={37} y={-11} color={honey} k={0.76} />
        </g>
      )}
    </g>
  )
}

function Bulb({ glow }: { glow: number }) {
  return (
    <g>
      <circle r={72 + 13 * glow} fill={honey} opacity={glow * 0.28} />
      <g opacity={glow}>
        {[-112, -75, -38, 0, 38, 75, 112].map((a) => (
          <path
            key={a}
            d="M0 -73V-90"
            stroke="#f69c31"
            strokeWidth={7}
            transform={`rotate(${a})`}
          />
        ))}
      </g>
      <path
        d="M-27 77Q-28 54 -43 43C-86 5 -59 -66 0 -66C59 -66 86 5 43 43Q28 54 27 77Z"
        fill={white}
        stroke={ink}
        strokeWidth="5"
      />
      <path
        d="M-27 77Q-28 54 -43 43C-86 5 -59 -66 0 -66C59 -66 86 5 43 43Q28 54 27 77Z"
        fill={honey}
        opacity={glow}
        stroke={ink}
        strokeWidth="5"
      />
      <Stroke d="M-42 -16Q-38 -37 -16 -43" color={white} w={10} />
      <Stroke d="M-8 76L-19 13C-24 -12 -42 25 -14 20L14 20C42 25 24 -12 19 13L8 76" w={5} />
      <rect x="-29" y="71" width="58" height="35" rx="12" fill={ink} />
      <rect x="-18" y="96" width="36" height="19" rx="8" fill={ink} />
      <Stroke d="M-20 84L21 78M-20 96L21 90" color={lavender} w={5} />
    </g>
  )
}
function KeyPress({ press }: { press: number }) {
  return (
    <g>
      <rect x="-87" y="68" width="179" height="57" rx="16" fill={ink} />
      <rect x="-87" y="61" width="179" height="41" rx="16" fill={purple} />
      <rect x="-63" y="72" width="131" height="15" rx="7" fill={shadow} />
      <g transform={`translate(0 ${26 * press})`}>
        <path d="M-52 53V15Q-52 2 -37 2H36Q51 2 51 15V53Q0 70 -52 53" fill="#d64854" />
        <rect x="-52" y="1" width="103" height="31" rx="10" fill={coral} />
        <rect x="-31" y="10" width="62" height="9" rx="4.5" fill={white} />
      </g>
      <g transform={`translate(0 ${47 * press - 29})`}>
        <path
          fill={tan}
          d="M34 -68Q23 -83 3 -81L-39 -74Q-71 -71 -66 -42L-61 -19Q-57 -4 -46 -7Q-35 -4 -34 -15Q-29 -9 -22 -11Q-13 -10 -12 -19L-10 -1Q-9 14 1 14Q14 15 15 1L16 -23Q41 -35 44 -55L74 -75L48 -108Z"
        />
        <Stroke d="M-39 -43L-34 -15M-16 -45L-12 -19M17 -42L16 -23" w={4} color={blush} />
        <path d="M37 -107L62 -133L105 -90L75 -61Z" fill={purple} />
        <path d="M33 -99L44 -109L80 -71L70 -60Z" fill={white} />
      </g>
      <g opacity={press}>
        <Stroke d="M-62 22L-80 12M-66 40L-86 43M62 22L80 12M66 40L86 43" color={purple} w={6} />
      </g>
    </g>
  )
}
function Link({ t, k = 1, x = 0, y = 0 }: { t: number; k?: number; x?: number; y?: number }) {
  const motion = arc(t)
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(-26)`}>
      {[-1, 1].map((i) => (
        <rect
          key={i}
          x={i * (29 - 3 * motion) - 36}
          y="-21"
          width="72"
          height="42"
          rx="21"
          stroke={i === 1 ? mint : honey}
          strokeWidth="12"
          fill="none"
        />
      ))}
      <path d="M-17 0H17" stroke={white} strokeWidth="10" />
    </g>
  )
}
function Computer({ step, t }: Moment) {
  const p = smooth(t, 0.15, 0.69)
  return (
    <g>
      <rect x="-105" y="-86" width="216" height="172" rx="24" fill={shadow} />
      <rect
        x="-111"
        y="-96"
        width="219"
        height="166"
        rx="23"
        fill={white}
        stroke={ink}
        strokeWidth="5"
      />
      <rect x="-97" y="-82" width="189" height="113" rx="17" fill={ink} />
      <path d="M-89 -69Q-43 -80 76 -74L14 -32L-86 14Z" fill="#302d66" />
      <rect x="-88" y="44" width="64" height="10" rx="5" fill={ink} />
      <circle cx="71" cy="49" r="7" fill={teal} />
      <circle cx="50" cy="49" r="7" fill={honey} />
      <path
        d="M-96 81H91L118 118L118 130Q118 137 108 137H-108Q-118 137 -118 128V118Z"
        fill={shadow}
      />
      <path
        d="M-96 78H91L118 118Q118 124 114 124H-112Q-118 124 -118 118Z"
        fill={white}
        stroke={ink}
        strokeWidth="4"
      />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              x={-89 + i * 20}
              y={88 + row * 11}
              width={16}
              height={7}
              rx="2"
              fill={row === 2 && i === 7 ? coral : purple}
            />
          ))}
        </g>
      ))}
      {step === 1 ? (
        <g>
          <Sign x={-1} y={-8} size={55} color={mint}>
            {'1956'.slice(0, Math.floor(smooth(t, 0.12, 0.56) * 4))}
          </Sign>
          <Stroke d={`M-58 7H${-58 + 112 * p}`} color={mint} w={4} />
        </g>
      ) : step === 2 ? (
        <g>
          {[-1, 0, 1].map((i) => (
            <g key={i} transform={`translate(${-16 * p + 15} ${i * 17 - 27})`}>
              <path
                d="M-48 -3L0 -21L48 -3L0 15Z"
                stroke={ink}
                strokeWidth={4}
                fill={i === -1 ? honey : i === 0 ? mint : purple}
              />
            </g>
          ))}
          <g opacity={p} transform={`translate(${51 + 6 * p} -23)`}>
            <rect x="-20" y="-26" width="40" height="49" rx="4" fill={white} />
            <Stroke d="M-9 -14H9M-9 -5H2" w={4} color={lavender} />
            <Stroke d="M-7 8L-2 13L8 3" color={teal} w={4} />
          </g>
        </g>
      ) : (
        <Link t={t} k={1.06} x={-3} y={-26} />
      )}
    </g>
  )
}
function Flow({ x, end, y, p }: { x: number; end: number; y: number; p: number }) {
  return (
    <g>
      <Stroke d={`M${x} ${y}H${end}m-13 -13l13 13 -13 13`} color={ink} w={6} />
      <circle
        cx={between(x, end, p)}
        cy={y}
        r="9"
        fill={purple}
        stroke={white}
        strokeWidth="3"
        opacity={arc(p)}
      />
    </g>
  )
}
function Circuit({ step, t }: Moment) {
  const direct = step === 0
  const comparison = step === 4
  const glow = smooth(t, 0.02, 0.27),
    press = smooth(t, 0.55, 0.71) * (1 - smooth(t, 0.87, 1))
  const p = direct ? 0 : step === 1 ? smooth(t, 0.02, 0.4) : 1
  const k = between(1, 0.68, p)
  const focus = step === 3 ? smooth(t, 0.08, 0.62) : 0
  const left = between(123, 86, p),
    right = between(465, 510, p)
  return (
    <g>
      <path
        d="M37 228C14 112 104 56 209 82S409 -6 526 92C633 181 550 305 444 313S270 287 142 318Q40 339 37 228Z"
        fill="#d5ceff"
      />
      <Star x={179} y={42} s={0.8 + arc(t) * 0.2} color={purple} />
      <Star x={426} y={63} s={0.95} color={teal} />
      <Star x={52} y={310} s={0.8} color={honey} />
      <g transform={comparison ? 'translate(87 113) scale(.71)' : undefined}>
        <g transform={`translate(${left} 170) scale(${k})`}>
          <Bulb glow={comparison ? 1 : glow} />
        </g>
        <g transform={`translate(${right} 169) scale(${k})`}>
          <KeyPress press={comparison ? 1 : press} />
        </g>
        <g transform={`translate(${left} 328)`}>
          <circle r="29" fill={ink} />
          <Sign size={36} x={0} y={13} color={honey}>
            E
          </Sign>
        </g>
        <g transform={`translate(${right} 328)`}>
          <circle r="29" fill={ink} />
          <Sign size={36} x={0} y={13} color={mint}>
            R
          </Sign>
        </g>
        {direct ? (
          <Flow x={211} end={383} y={180} p={smooth(t, 0.18, 0.57)} />
        ) : (
          <>
            <Flow x={left + 59} end={between(300, 180, p)} y={180} p={smooth(t, 0.08, 0.38)} />
            <Flow x={between(300, 417, p)} end={right - 65} y={180} p={smooth(t, 0.41, 0.72)} />
            <g transform={`translate(300 168) scale(${p * (0.91 + 0.13 * focus)})`}>
              <Computer t={t} step={step} />
            </g>
            {step === 2 && (
              <g transform={`translate(300 49) scale(${smooth(t, 0.18, 0.53)})`}>
                <Beam x={0} y={13} k={1.2} color={purple} />
              </g>
            )}
          </>
        )}
        {step === 3 && (
          <g opacity={focus}>
            <Stroke d="M123 326H474" color={purple} dash="6 9" w={4} />
            <rect x="250" y="302" width="101" height="57" rx="25" fill={ink} />
            <Link t={t} x={300} y={330} k={0.64} />
          </g>
        )}
      </g>
      {comparison && (
        <g transform={`translate(0 ${-21 + 21 * smooth(t, 0, 0.28)})`} opacity={smooth(t, 0, 0.31)}>
          <rect x="62" y="26" width="476" height="107" rx="48" fill={white} />
          <circle cx="119" cy="80" r="34" fill={ink} />
          <Sign x={119} y={94} color={honey} size={40}>
            E
          </Sign>
          <circle cx="479" cy="80" r="34" fill={ink} />
          <Sign x={479} y={94} color={mint} size={40}>
            R
          </Sign>
          <Flow x={169} end={428} y={80} p={smooth(t, 0.22, 0.69)} />
          <rect x="232" y="39" width="136" height="83" rx="33" fill={ink} />
          <Link t={t} k={0.82} x={300} y={79} />
          <Stroke d="M300 126V174" w={5} color={purple} dash="6 9" />
        </g>
      )}
    </g>
  )
}

export default function ScenesB({ id, step, t }: Frame) {
  const Scene = id === 5 ? Pointing : id === 6 ? Orbit : id === 7 ? Sequence : Circuit
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <Scene step={step} t={t} />
    </g>
  )
}
