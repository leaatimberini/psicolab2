import { useRef, useState } from "react"
import { ArrowRight, Check, Delete, Lightbulb, RotateCcw } from "lucide-react"
import type { ExperienceProps } from "./Experiences"
import {
  code,
  construction,
  dimensions,
  inputs,
  labs,
  mediation,
  route,
  science,
  tasks,
  type Round,
} from "./labs"

type Finish = (success: boolean) => void
type Action = { finish: Finish }

function Complexity({ finish }: Action) {
  const [time, setTime] = useState(6)
  const [support, setSupport] = useState(4)
  const [questions, setQuestions] = useState(5)
  const [cycles, setCycles] = useState(0)
  const bound = (x: number) => Math.round(Math.max(0, Math.min(10, x)))
  const focus = bound((time + 10 - questions) / 2)
  const progress = bound((focus + support) / 2)
  const next = bound(questions + 5 - progress)
  const values = [
    ["Dudas", questions, 117, 54],
    ["Atención", focus, 387, 54],
    ["Avance", progress, 387, 194],
    ["Dudas luego", next, 117, 194],
  ] as const
  return (
    <div className="xp-stack">
      <h2>Un circuito de estudio</h2>
      <p>
        Cambiá el tiempo o la colaboración y observá el efecto en los cuatro
        nodos. Para ver la retroacción, avanzá una ronda.
      </p>
      <div className="xp-range">
        <label>
          Tiempo disponible · {time}/10
          <input
            type="range"
            min="0"
            max="10"
            value={time}
            onChange={(e) => setTime(+e.target.value)}
          />
        </label>
        <label>
          Colaboración · {support}/10
          <input
            type="range"
            min="0"
            max="10"
            value={support}
            onChange={(e) => setSupport(+e.target.value)}
          />
        </label>
      </div>
      <svg
        role="img"
        aria-label={values
          .map(([label, value]) => label + " " + value)
          .join(", ")}
        viewBox="0 0 504 248"
        className="xp-network"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M213 54H289L279 44M289 54L279 64M387 99V148L377 138M387 148L397 138M291 194H215L225 184M215 194L225 204M117 149V100L107 110M117 100L127 110" />
        </g>
        {values.map(([label, value, x, y]) => (
          <g transform={"translate(" + x + " " + y + ")"} key={label}>
            <rect
              x="-91"
              y="-42"
              width="182"
              height="84"
              rx="20"
              fill="var(--card)"
              stroke="var(--line)"
              strokeWidth="2"
            />
            <text
              textAnchor="middle"
              y="-11"
              fill="var(--ink)"
              fontSize="22"
              fontWeight="600"
            >
              {label}
            </text>
            <text
              textAnchor="middle"
              y="16"
              fill="var(--primary)"
              fontSize="22"
              fontWeight="700"
            >
              {value}/10
            </text>
            <rect
              x="-60"
              y="25"
              width="120"
              height="6"
              rx="3"
              fill="var(--line)"
            />
            <rect
              x="-60"
              y="25"
              width={value * 12}
              height="6"
              rx="3"
              fill="var(--primary)"
              style={{ transition: "width .3s" }}
            />
          </g>
        ))}
      </svg>
      <div aria-live="polite" className="xp-answer">
        <strong>Ronda {cycles + 1}. </strong>Con {time} de tiempo y {questions}{" "}
        de dudas, quedan {focus} de atención. Con la colaboración, el avance
        llega a {progress}. Las dudas{" "}
        {next === questions
          ? "se mantienen en "
          : next < questions
            ? "bajan a "
            : "suben a "}
        {next}. Al avanzar, vuelven al inicio de la red.
      </div>
      <div className="xp-row">
        <button
          className="btn"
          onClick={() => {
            setQuestions(next)
            setCycles(cycles + 1)
          }}
        >
          Avanzar una ronda
        </button>
        {cycles > 0 && (
          <button className="btn secondary" onClick={() => finish(true)}>
            Ver conclusión
          </button>
        )}
      </div>
    </div>
  )
}

function Ensemble({ finish }: Action) {
  const instruments = ["Bajo", "Piano", "Batería"]
  const [selected, setSelected] = useState([0])
  const [synced, setSynced] = useState(false)
  const beats = [
    [0, 3, 4, 7],
    [0, 2, 4, 6],
    [0, 1, 2, 3, 4, 5, 6, 7],
  ]
  const full = selected.length === 3
  return (
    <div className="xp-stack">
      <h2>Una partitura en común</h2>
      <p>
        Sumá los tres instrumentos. Cada marca representa una entrada en la
        partitura visual. Después probá coordinarlos.
      </p>
      <div className="xp-options">
        {instruments.map((name, i) => (
          <button
            key={name}
            aria-pressed={selected.includes(i)}
            onClick={() => {
              setSelected(
                selected.includes(i)
                  ? selected.filter((v) => v !== i)
                  : [...selected, i],
              )
              setSynced(false)
            }}
          >
            {selected.includes(i) ? "Quitar " : "Sumar "}
            {name}
          </button>
        ))}
      </div>
      <div className="xp-score" aria-label="Partitura visual">
        {instruments.map((name, i) => (
          <div key={name}>
            <strong>{name}</strong>
            {Array.from({ length: 8 }, (_, k) => (
              <span
                key={k}
                className={
                  selected.includes(i) && beats[i].includes(k) ? "xp-beat" : ""
                }
                style={{
                  transform: synced
                    ? "none"
                    : "translateX(" + (i - 1) * 24 + "%)",
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <p aria-live="polite" className="xp-answer">
        {selected.length === 0
          ? "La partitura está vacía. Elegí un instrumento."
          : selected.length === 1
            ? "Hay una línea individual. Todavía no se escucha en relación con otras."
            : synced
              ? "Las entradas coinciden en los tiempos 1 y 5. Aparece un patrón conjunto que ninguna parte produce sola. A la vez, cada integrante debe respetar el pulso y pierde libertad para entrar cuando quiera."
              : "Conviven varias líneas con entradas desfasadas. Reunir piezas todavía no alcanza para lograr un pulso común."}
      </p>
      <div className="xp-row">
        <button
          className="btn secondary"
          disabled={!full}
          onClick={() => setSynced(!synced)}
        >
          {synced ? "Descoordinar" : "Coordinar el pulso"}
        </button>
        {synced && (
          <button className="btn" onClick={() => finish(true)}>
            Ver conclusión
          </button>
        )}
      </div>
    </div>
  )
}

function Journey({ id, finish }: { id: number } & Action) {
  const series: (Round | (typeof science)[number])[] =
    id === 3 ? route : id === 4 ? construction : id === 6 ? mediation : science
  const [round, setRound] = useState(0)
  const [choices, setChoices] = useState<number[]>([])
  const current = series[round]
  const choice = choices[round]
  const last = round === series.length - 1
  const graded = "answer" in current
  const heading = useRef<HTMLHeadingElement>(null)
  const selected = choice !== undefined
  return (
    <div className="xp-stack">
      <div className="xp-row">
        {series.map((item, i) => (
          <span
            key={i}
            className={"xp-chip" + (round === i ? " xp-current" : "")}
          >
            {i + 1}. {item.stage}
          </span>
        ))}
      </div>
      <h2 ref={heading} tabIndex={-1}>
        {current.stage}
      </h2>
      <p>{current.situation}</p>
      <h3>{current.prompt}</h3>
      <div className="xp-options" key={round}>
        {current.choices.map((label, i) => (
          <button
            key={label}
            aria-pressed={choice === i}
            onClick={() => setChoices([...choices.slice(0, round), i])}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {selected && (
          <p className="xp-answer">
            <strong>
              {graded
                ? choice === current.answer
                  ? "Bien observado. "
                  : "Revisá este paso. "
                : "Consecuencia. "}
            </strong>
            {current.feedback[choice]}
          </p>
        )}
      </div>
      <div className="xp-row">
        <button
          className="btn"
          disabled={!selected}
          onClick={() => {
            if (last)
              finish(
                series.every(
                  (item, i) =>
                    !("answer" in item) || choices[i] === item.answer,
                ),
              )
            else {
              setRound(round + 1)
              requestAnimationFrame(() => heading.current?.focus())
            }
          }}
        >
          {last ? "Ver conclusión" : "Continuar"}
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  )
}

function Room({ finish }: Action) {
  const [round, setRound] = useState(0)
  const [symbols, setSymbols] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [meaning, setMeaning] = useState(-1)
  const input = inputs[round]
  const matched = input?.every((x, i) => symbols[i] === (x + 1) % 4)
  const names = ["rombo", "círculo", "triángulo", "cuadrado"]
  if (!input)
    return (
      <div className="xp-stack">
        <h2>Pasaste los tres mensajes</h2>
        <p>
          Ahora alguien dice que el último mensaje era una invitación a
          estudiar. ¿Qué evidencia aporta tu desempeño sobre ese significado?
        </p>
        <div className="xp-options">
          {[
            "El código demuestra que entendí la invitación.",
            "No puedo saber qué decía sólo por haber seguido la regla.",
          ].map((option, i) => (
            <button
              key={i}
              aria-pressed={meaning === i}
              onClick={() => setMeaning(i)}
            >
              {option}
            </button>
          ))}
        </div>
        {meaning >= 0 && (
          <>
            <p className="xp-answer" role="status">
              {meaning === 1 ? "Exacto. " : "Revisá la diferencia. "}El manual
              te permitía responder sin interpretar el contenido.
            </p>
            <button className="btn" onClick={() => finish(meaning === 1)}>
              Ver conclusión
            </button>
          </>
        )}
      </div>
    )
  return (
    <div className="xp-stack">
      <h2>Mensaje {round + 1} de 3</h2>
      <p>
        Aplicá una sola sustitución a cada símbolo de entrada. Respetá el orden.
      </p>
      <div className="xp-row">
        {code.map((symbol, i) => (
          <span
            key={i}
            className="xp-chip xp-code"
            role="img"
            aria-label={names[i] + " cambia a " + names[(i + 1) % 4]}
          >
            {symbol} → {code[(i + 1) % 4]}
          </span>
        ))}
      </div>
      <div className="xp-messages">
        <p>
          Entrada{" "}
          <strong role="img" aria-label={input.map((i) => names[i]).join(", ")}>
            {input.map((i) => code[i]).join(" ")}
          </strong>
        </p>
        <p>
          Salida{" "}
          <strong
            role="img"
            aria-label={input
              .map((_, i) => names[symbols[i]] ?? "vacío")
              .join(", ")}
          >
            {input.map((_, i) => code[symbols[i]] ?? "·").join(" ")}
          </strong>
        </p>
      </div>
      <div className="xp-row">
        {code.map((symbol, i) => (
          <button
            className="btn secondary xp-code"
            key={i}
            aria-label={"Agregar " + names[i]}
            disabled={symbols.length === input.length}
            onClick={() => setSymbols([...symbols, i])}
          >
            {symbol}
          </button>
        ))}
        <button
          className="btn secondary"
          disabled={!symbols.length}
          onClick={() => {
            setSymbols(symbols.slice(0, -1))
            setSubmitted(false)
          }}
        >
          <Delete size={17} /> Borrar
        </button>
      </div>
      <div aria-live="polite">
        {submitted && (
          <p className="xp-answer">
            {matched
              ? "Respuesta correcta según el manual."
              : "Revisá la posición " +
                (input.findIndex((x, i) => symbols[i] !== (x + 1) % 4) + 1) +
                ". Borrá desde el final y probá de nuevo."}
          </p>
        )}
      </div>
      <button
        className="btn"
        disabled={symbols.length !== input.length}
        onClick={() => {
          if (submitted && matched) {
            setRound(round + 1)
            setSymbols([])
            setSubmitted(false)
          } else setSubmitted(true)
        }}
      >
        {submitted && matched ? "Continuar" : "Comprobar"}
      </button>
    </div>
  )
}

function Support({
  finish,
  complete,
}: Action & Pick<ExperienceProps, "complete">) {
  const [record, setRecord] = useState<number[]>([])
  const [input, setInput] = useState("")
  const [help, setHelp] = useState(0)
  const [state, setState] = useState<"start" | "review" | "solved">("start")
  const i = record.length
  const task = tasks[i]
  if (!task)
    return (
      <div className="xp-stack">
        <h2>Tus resoluciones</h2>
        {record.map((h, j) => (
          <p className="xp-answer" key={j}>
            <strong>{tasks[j].problem} </strong>
            {h
              ? "Con ayuda · " + h + (h === 1 ? " pista" : " pistas")
              : "De forma independiente"}
          </p>
        ))}
        <p>¿Qué parte de la ayuda podrías darte vos en otra serie?</p>
        <button className="btn" onClick={() => finish(true)}>
          Ver conclusión
        </button>
      </div>
    )
  return (
    <div className="xp-stack">
      <span className="eyebrow">
        Desafío {i + 1} de {tasks.length}
      </span>
      <h2>{task.problem}</h2>
      <p>{task.question}</p>
      <p className="xp-muted">
        Intentá primero sin ayuda. Si pedís una pista, la resolución se
        registrará como asistida.
      </p>
      {task.hints.slice(0, help).map((hint, j) => (
        <p className="xp-answer" key={j}>
          <strong>Pista {j + 1}. </strong>
          {hint}
        </p>
      ))}
      {state !== "solved" && (
        <form
          className="xp-stack"
          onSubmit={(e) => {
            e.preventDefault()
            if (+input === task.answer) {
              setState("solved")
              complete(
                "zdp-" + (i + 1) + "-" + (help ? "asistida" : "independiente"),
                7,
                true,
              )
            } else setState("review")
          }}
        >
          <label className="xp-input">
            Tu respuesta
            <input
              inputMode="numeric"
              pattern="[0-9]+"
              required
              value={input}
              maxLength={5}
              onChange={(e) => {
                setInput(e.target.value)
                setState("start")
              }}
            />
          </label>
          <div className="xp-row">
            <button className="btn" type="submit">
              Comprobar
            </button>
            {help < task.hints.length && (
              <button
                type="button"
                className="btn secondary"
                onClick={() => {
                  setHelp(help + 1)
                  setState("start")
                }}
              >
                <Lightbulb size={16} /> Pedir pista {help + 1}
              </button>
            )}
          </div>
        </form>
      )}
      <div aria-live="polite">
        {state === "review" && (
          <p className="xp-answer">
            Ese valor no sigue la regla. Revisá los dos últimos términos y probá
            otra vez.
          </p>
        )}
        {state === "solved" && (
          <p className="xp-answer">
            <strong>¡Lo resolviste {help ? "con ayuda" : "sin ayuda"}! </strong>
            {task.reason}
          </p>
        )}
      </div>
      {state === "solved" && (
        <button
          className="btn"
          onClick={() => {
            setRecord([...record, help])
            setState("start")
            setInput("")
            setHelp(0)
          }}
        >
          {i === tasks.length - 1
            ? "Comparar resoluciones"
            : "Siguiente desafío"}
        </button>
      )}
    </div>
  )
}

function Comparison({ finish }: Action) {
  const [quiz, setQuiz] = useState(false)
  const [row, setRow] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const current = dimensions[row]
  const side = [2, 1, 1, 2, 1, 2][row]
  const selected = answers[row]
  const tried = selected !== undefined
  const all = Object.keys(answers).length === dimensions.length
  return (
    <div className="xp-stack">
      <div className="xp-row">
        <button
          className={"btn" + (quiz ? " secondary" : "")}
          aria-pressed={!quiz}
          onClick={() => setQuiz(false)}
        >
          Explorar cuadro
        </button>
        <button
          className={"btn" + (quiz ? "" : " secondary")}
          aria-pressed={quiz}
          onClick={() => setQuiz(true)}
        >
          Practicar
        </button>
      </div>
      <p className="xp-muted">
        El mecanicismo reúne asociacionismo y procesamiento de información. El
        organicismo reúne estructuralismo y constructivismo en este esquema.
      </p>
      {!quiz ? (
        <div className="xp-table">
          <div className="xp-headings">
            <strong>Dimensión</strong>
            <strong>Mecanicismo</strong>
            <strong>Organicismo</strong>
          </div>
          {dimensions.map(([axis, mech, org], i) => (
            <button
              key={axis}
              aria-pressed={row === i}
              onClick={() => setRow(i)}
            >
              <strong>{axis}</strong>
              <span>{mech}</span>
              <span>{org}</span>
            </button>
          ))}
        </div>
      ) : (
        <>
          <div className="xp-options">
            {dimensions.map(([axis], i) => (
              <button
                key={axis}
                aria-pressed={row === i}
                onClick={() => setRow(i)}
              >
                {answers[i] !== undefined ? "✓ " : ""}
                {axis}
              </button>
            ))}
          </div>
          <h2>{current[0]}</h2>
          <p>
            ¿Qué característica corresponde al{" "}
            <strong>{side === 1 ? "mecanicismo" : "organicismo"}</strong> en
            esta dimensión?
          </p>
          <div className="xp-options">
            {(row % 3 === 0 ? [1, 2] : [2, 1]).map((col) => (
              <button
                aria-pressed={selected === col}
                key={col}
                onClick={() => setAnswers({ ...answers, [row]: col })}
              >
                {current[col]}
              </button>
            ))}
          </div>
        </>
      )}
      <div aria-live="polite">
        {(!quiz || tried) && (
          <p className="xp-answer">
            <strong>
              {quiz
                ? selected === side
                  ? "Acierto. "
                  : "Revisá la comparación. "
                : current[0] + ". "}
            </strong>
            {quiz &&
              "Mecanicismo · " +
                current[1] +
                ". Organicismo · " +
                current[2] +
                ". "}
            {current[3]}
          </p>
        )}
      </div>
      <div className="xp-row">
        {quiz && !all && (
          <button
            className="btn secondary"
            disabled={!tried}
            onClick={() =>
              setRow(dimensions.findIndex((_, i) => answers[i] === undefined))
            }
          >
            Pendientes · {6 - Object.keys(answers).length}
          </button>
        )}
        <button
          className="btn"
          disabled={quiz && !all}
          onClick={() =>
            finish(
              !quiz ||
                [2, 1, 1, 2, 1, 2].every((side, i) => answers[i] === side),
            )
          }
        >
          Ver conclusión
        </button>
      </div>
    </div>
  )
}

export function Simulation({ index, go, complete }: Required<ExperienceProps>) {
  const lab = labs[index - 1]
  const [finished, setFinished] = useState(false)
  const [run, setRun] = useState(0)
  const container = useRef<HTMLElement>(null)
  function focus() {
    requestAnimationFrame(() => {
      container.current?.focus({ preventScroll: true })
      container.current?.scrollIntoView({ block: "nearest" })
    })
  }
  function finish(success: boolean) {
    complete("laboratorio-" + index, lab.module, success)
    setFinished(true)
    focus()
  }
  return (
    <>
      <span className="eyebrow">Demostración educativa · {lab.author}</span>
      <h1>{lab.title}</h1>
      <p className="xp-muted">{lab.intro}</p>
      <section
        ref={container}
        tabIndex={-1}
        aria-label={lab.title}
        className="panel xp-lab"
      >
        {finished ? (
          <div className="xp-stack">
            <span className="eyebrow">
              <Check size={17} /> Recorrido completo
            </span>
            <h2>¿Qué observaste?</h2>
            <p>{lab.closing}</p>
            <p className="xp-answer">
              Para practicar, explicá con tus palabras qué representa la
              experiencia. Buscá un ejemplo nuevo y una diferencia con este
              caso.
            </p>
            <div className="xp-row">
              <button
                className="btn"
                onClick={() => go("estudiar/" + lab.module)}
              >
                Ir al módulo {lab.module}
                <ArrowRight size={16} />
              </button>
              <button
                className="btn secondary"
                onClick={() => go("laboratorio")}
              >
                Otras experiencias
              </button>
            </div>
          </div>
        ) : (
          <div key={run}>
            {index === 1 ? (
              <Complexity finish={finish} />
            ) : index === 2 ? (
              <Ensemble finish={finish} />
            ) : index === 5 ? (
              <Room finish={finish} />
            ) : index === 7 ? (
              <Support finish={finish} complete={complete} />
            ) : index === 9 ? (
              <Comparison finish={finish} />
            ) : (
              <Journey id={index} finish={finish} />
            )}
          </div>
        )}
        <button
          className="xp-back"
          onClick={() => {
            setFinished(false)
            setRun(run + 1)
            focus()
          }}
        >
          <RotateCcw size={16} /> Volver a empezar
        </button>
      </section>
      <div className="xp-muted xp-scope">
        <strong>Alcance del modelo · Apunte, pág. {lab.page}</strong>
        <p>{lab.scope}</p>
      </div>
    </>
  )
}
