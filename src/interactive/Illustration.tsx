import type { Story } from "./stories"

const people = [
  {
    skin: "#edaa83",
    shade: "#cc735b",
    hair: "#312541",
    shirt: "#6953ce",
    dark: "#483097",
  },
  {
    skin: "#d78b61",
    shade: "#b8644a",
    hair: "#492935",
    shirt: "#0c8279",
    dark: "#005854",
  },
  {
    skin: "#a45c46",
    shade: "#864238",
    hair: "#282039",
    shirt: "#ffb550",
    dark: "#d8792d",
  },
  {
    skin: "#ffcca0",
    shade: "#da8964",
    hair: "#674454",
    shirt: "#273d68",
    dark: "#122349",
  },
  {
    skin: "#edaa83",
    shade: "#cc735b",
    hair: "#312541",
    shirt: "#287fc2",
    dark: "#194e92",
  },
]
const backgrounds = [
  ["#d8d2ff", "#b1a0ff", "#7662cc"],
  ["#ffdebd", "#f8b89e", "#d86351"],
  ["#c6dcff", "#8ab3ee", "#3950ad"],
  ["#d2eee9", "#92d3c9", "#208277"],
  ["#f9d6e6", "#f8aacf", "#bb4e8b"],
  ["#f8ebbb", "#f4c476", "#a85a2d"],
]

function Portrait({
  person,
  flip = false,
  serious = false,
}: {
  person: number
  flip?: boolean
  serious?: boolean
}) {
  const { skin, shade, hair, shirt, dark } = people[person]
  const glasses = person === 1 || person === 3
  return (
    <g
      transform={flip ? "translate(470 141) scale(-1 1)" : "translate(130 141)"}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {person === 0 && (
        <path
          fill={hair}
          d="M45 -15C50 -74 -45 -85 -61 -32S-68 46 -90 86Q-30 122 49 70L42 -12Z"
        />
      )}
      {person === 2 && (
        <g fill={hair}>
          {[
            [-41, -37, 39],
            [-69, -13, 30],
            [-61, 26, 39],
            [-38, 52, 32],
            [25, 29, 32],
            [18, -30, 42],
          ].map(([cx, cy, r]) => (
            <circle key={cx} cx={cx} cy={cy} r={r} />
          ))}
        </g>
      )}
      {person === 3 && (
        <g fill={hair}>
          <circle cx="-42" cy="-49" r="30" />
          <circle cx="-10" cy="-10" r="55" />
          <path d="M-56 -24q-4 26 21 57l42 -17Z" />
        </g>
      )}
      <path
        fill={shirt}
        d="M-27 52C-78 67 -97 63 -112 163H85Q78 70 36 59L17 51Z"
      />
      <path
        fill={dark}
        d="M-84 163Q-79 122 -63 97Q-72 140 -66 163M52 163l-5 -61 18 61"
      />
      {person === 3 && <path d="M-28 52L16 158L32 52" fill="#fffbec" />}
      <path fill={skin} d="M-25 8L-27 53Q-10 86 23 62L14 8Z" />
      <path fill={shade} d="M-24 14L-25 32Q-18 47 19 49L16 17Z" />
      <path
        fill={skin}
        d="M-42 -11C-42 -61 35 -68 42 -20L43 -6L50 5Q52 10 43 10C39 55 -19 40 -32 12Z"
      />
      {person === 0 && (
        <g fill={hair}>
          <path d="M-23 -6Q3 -13 12 -43Q28 -25 45 -23Q38 -58 3 -60Q-53 -59 -53 -8L-34 21Z" />
          <path d="M-6 -24Q-10 23 -36 43Q-14 9 -25 -7Z" />
        </g>
      )}
      {person === 1 && (
        <g fill={hair}>
          <path d="M-38 17Q-61 -25 -42 -46Q-4 -72 49 -39L45 -20L26 -25L-19 -23L-26 2Z" />
          {[
            [-40, -33],
            [-27, -50],
            [-3, -53],
            [21, -53],
            [37, -41],
            [13, -39],
            [-13, -37],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="18" />
          ))}
        </g>
      )}
      {person === 2 && (
        <g fill={hair}>
          {[
            [-39, -7],
            [-22, -27],
            [-9, -44],
            [12, -38],
            [34, -40],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="18" />
          ))}
        </g>
      )}
      {person === 3 && (
        <g>
          <path
            fill={hair}
            d="M-32 14Q-14 1 -10 -27Q18 -12 45 -20Q35 -61 -1 -61L-50 -31Z"
          />
          <path
            stroke="#cda8a2"
            fill="none"
            strokeWidth="4"
            d="M-15 -41Q16 -20 34 -28"
          />
        </g>
      )}
      {person === 4 && (
        <path
          fill={hair}
          d="M-40 14Q-65 -52 -18 -57Q36 -72 45 -32Q23 -19 -3 -25L-14 -8L-24 -7L-24 8Z"
        />
      )}
      <circle cx="-28" cy="3" r="10" fill={skin} />
      <path
        stroke={shade}
        fill="none"
        strokeWidth="2.5"
        d="M-32 2Q-27 -3 -25 5M22 0L25 8L21 9"
      />
      {(person === 0 || person === 2) && (
        <circle
          cx="-29"
          cy="18"
          r="8"
          fill="none"
          stroke="#ffda71"
          strokeWidth="3"
        />
      )}
      {person === 3 && <circle cx="-29" cy="11" r="4" fill="#fff5e0" />}
      <g stroke="#30213c" strokeWidth="3.2" fill="none">
        <path
          d={
            serious
              ? "M-5 -12L8 -17M32 -17L39 -13"
              : "M-5 -14Q1 -18 8 -15M32 -16L39 -15"
          }
        />
        <path d={serious ? "M10 20Q18 15 26 19" : "M10 17Q19 26 28 17"} />
      </g>
      <g fill="#2d1b35">
        <ellipse cx="5" cy="-3" rx="2.5" ry="4.4" />
        <ellipse cx="37" cy="-3" rx="2.5" ry="4.4" />
      </g>
      {glasses && (
        <g fill="none" stroke="#30213c" strokeWidth="2.7">
          <circle cx="3" cy="-1" r="14" />
          <circle cx="37" cy="-1" r="12" />
          <path d="M-11 -3L-26 -5M17 -3Q20 -6 25 -3" />
        </g>
      )}
      {person === 0 && (
        <path
          d="M-34 55Q-7 104 35 67"
          stroke="#fff4db"
          strokeWidth="6"
          fill="none"
        />
      )}
      {person === 1 && (
        <path
          d="M-30 43Q-65 43 -81 62L-8 95L44 73L24 49Q26 70 -9 71Z"
          fill={dark}
        />
      )}
      {person === 2 && (
        <path
          d="M-38 56Q-23 91 19 79Q38 76 34 59L19 55Q-10 70 -25 48Z"
          fill="#ffe4b1"
        />
      )}
      {person === 3 && (
        <path
          fill={dark}
          d="M-24 46L10 139L-39 92L-25 80L-49 72ZM26 48L12 139L46 88L32 78L45 69Z"
        />
      )}
      {person === 4 && (
        <path
          fill="#dddffb"
          d="M-24 44L-6 71L-30 90L-48 62ZM22 48L-6 71L30 88L38 60Z"
        />
      )}
    </g>
  )
}

function Sign({ art, ink }: { art: string; ink: string }) {
  const labels: Record<string, string> = {
    question: "?",
    grade: "3",
    symbols: "◇ ○",
  }
  return (
    <g transform="translate(300 112)">
      <g className="xp-pop">
        <rect
          x="-66"
          y="-49"
          width="132"
          height="111"
          rx="20"
          fill={ink}
          opacity=".19"
          transform="rotate(5)"
        />
        <rect x="-66" y="-55" width="132" height="110" rx="20" fill="#fffef8" />
        <g
          fill="none"
          stroke={ink}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {art === "grade" && <circle r="37" stroke="#e55e52" />}
          {art === "door" && (
            <>
              <path fill="#ece8fd" d="M-29 39V-40H29V39M-42 39H42" />
              <path d="M-13 13H13M16 -3H16.5" />
            </>
          )}
          {art === "notes" && (
            <>
              <path fill="#e8e4fd" d="M-34 -26L16 -38L31 28L-21 39Z" />
              <path fill="#fff" d="M-20 -33H32V33H-20Z" />
              <path d="M-8 -14H18M-8 0H8M-8 14H13" />
            </>
          )}
          {art === "check" && (
            <path d="M-32 -3L-10 20L35 -23" stroke="#158165" strokeWidth="12" />
          )}
          {art === "glasses" && (
            <>
              <circle cx="-25" cy="4" r="21" fill="#ffce99" />
              <circle cx="25" cy="4" r="21" fill="#afe4ed" />
              <path d="M-4 1H4M-51 -5H-46M51 -5H46" />
            </>
          )}
          {art === "moon" && (
            <>
              <path
                fill="#ffe497"
                d="M10 -33A35 35 0 1 0 36 19Q-5 15 10 -33Z"
              />
              <path d="M31 -27V-9M22 -18H40" />
            </>
          )}
          {art === "loop" && (
            <>
              <path d="M-36 -5A36 36 0 0 1 36 -5L21 -18M36 -5L48 -20" />
              <path
                stroke="#17887c"
                d="M36 5A36 36 0 0 1 -36 5L-21 18M-36 5L-48 20"
              />
            </>
          )}
          {art === "wave" && (
            <>
              <path d="M-45 -18Q-35 -44 -22 -18T1 -18T23 -18T45 -18" />
              <path stroke="#6578c5" d="M-45 17Q-25 48 0 17T45 17" />
            </>
          )}
          {art === "sort" && (
            <>
              <g fill={ink}>
                <circle cx="-26" cy="-20" r="10" />
                <circle cx="-26" cy="20" r="10" />
              </g>
              <g fill="#f69961" stroke="#f69961">
                <path d="M9 -10L22 -32L35 -10ZM9 30L22 8L35 30Z" />
              </g>
            </>
          )}
        </g>
        {labels[art] && (
          <text
            textAnchor="middle"
            fill={art === "grade" ? "#cc443d" : ink}
            fontSize={art === "symbols" ? "41" : "54"}
            fontWeight="bold"
            y="17"
          >
            {labels[art]}
          </text>
        )}
        {art === "numbers" && (
          <text
            textAnchor="middle"
            fill={ink}
            fontSize="31"
            fontWeight="bold"
            y="-6"
          >
            2 · 5
            <tspan x="0" dy="36">
              11 · 23
            </tspan>
          </text>
        )}
      </g>
    </g>
  )
}

function Pointing({ step }: { step: number }) {
  const point = step === 3
  const giving = step === 2
  return (
    <>
      <Portrait flip person={4} />
      <path fill="#70baaf" d="M0 228Q244 216 600 229V290H0Z" />
      <g transform="translate(106 148)">
        <path d="M-56 145Q-63 28 -17 29Q31 22 43 145Z" fill="#fb9956" />
        <path d="M-40 72H29M-46 98H33" stroke="#ffe9a9" strokeWidth="12" />
        <path
          d="M-37 -12Q-39 -71 23 -54Q49 -48 47 -2C62 35 5 45 -19 21Z"
          fill="#fdc598"
        />
        <path
          d="M-21 5Q-16 -20 6 -30Q28 -15 48 -34Q26 -38 10 -60Q-23 -66 -39 -40Q-59 -17 -28 16Z"
          fill="#513040"
        />
        <circle cx="-23" cy="8" r="11" fill="#fdc598" />
        <ellipse cx="19" cy="-7" rx="4" ry="6" fill="#30213c" />
        <ellipse cx="41" cy="-7" rx="3" ry="5" fill="#30213c" />
        <path
          d="M25 12Q31 19 38 11"
          stroke="#602947"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g transform={point ? "rotate(0 10 54)" : undefined}>
          <g className="xp-arm">
            <path
              d="M10 53L104 47"
              stroke="#fdc598"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path
              d="M10 53L38 51"
              stroke="#fb9956"
              strokeWidth="34"
              strokeLinecap="round"
            />
            <path
              fill="#fdc598"
              d="M95 39Q108 24 114 30L111 37Q132 39 119 57L99 58Z"
            />
            <path
              stroke="#fdc598"
              strokeWidth="8"
              strokeLinecap="round"
              d={
                point
                  ? "M110 41H143"
                  : "M110 42L133 35M110 47H137M112 51L132 56"
              }
            />
          </g>
        </g>
      </g>
      {(giving || step === 1) && (
        <g>
          <path
            d={giving ? "M422 234L369 242L283 223" : "M421 238L381 245L346 223"}
            stroke="#edaa83"
            strokeWidth="30"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M431 229L384 242"
            stroke="#287fc2"
            strokeWidth="50"
            strokeLinecap="round"
          />
        </g>
      )}
      <g transform={giving ? "translate(268 191)" : "translate(313 189)"}>
        <g className="xp-pop">
          <circle r="33" fill="#ef6255" />
          <path
            d="M-28 -17Q2 1 22 -23M-22 24Q2 5 30 15"
            fill="none"
            stroke="#ffbc77"
            strokeWidth="8"
          />
          <circle r="5" cx="-12" cy="-18" fill="white" />
        </g>
      </g>
      {point && (
        <path
          d="M253 189L275 189"
          stroke="#309f95"
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="4 13"
        />
      )}
    </>
  )
}

export function Illustration({
  story,
  step,
  number,
}: {
  story: Story
  step: number
  number: number
}) {
  const [bg, mid, ink] = backgrounds[number - 1]
  const { left, right, art, description } = story.scenes[step]
  return (
    <svg
      className="xp-illustration"
      role="img"
      aria-label={description}
      viewBox="0 0 600 290"
    >
      <rect width="600" height="290" fill={bg} />
      <path fill={mid} opacity=".66" d="M0 80Q140 9 240 140T600 40V290H0Z" />
      <circle cx="83" cy="22" r="101" fill="#fff" opacity=".18" />
      <circle cx="509" cy="220" r="164" fill={mid} opacity=".55" />
      <g
        stroke={ink}
        fill="none"
        strokeWidth="5"
        opacity=".62"
        strokeLinecap="round"
      >
        <path d="M174 34H198M186 22V46M539 66H553M546 59V73M28 135H44M36 127V143" />
        <circle cx="406" cy="39" r="6" />
        <circle cx="45" cy="39" r="4" />
      </g>
      {number === 4 ? (
        <Pointing step={step} />
      ) : (
        <>
          <Portrait
            person={left}
            serious={step < 2 && number !== 3 && number !== 5}
          />
          <Portrait person={right} flip />
          <Sign art={art} ink={ink} />
          <path d="M0 269Q340 243 600 267V290H0Z" fill="#fff3dd" />
          <path
            d="M230 257L266 225L347 232L326 267Z"
            fill="#fff"
            stroke={mid}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M264 238L323 244M258 246L294 251"
            stroke={mid}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M339 259L370 234"
            stroke={ink}
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  )
}
