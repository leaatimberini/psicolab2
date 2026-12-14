"use client"

import { useRef, useState } from "react"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Clock3,
  Columns2,
  FileText,
  FlaskConical,
  Footprints,
  GraduationCap,
  HandHelping,
  MessageSquareText,
  Network,
  Shapes,
  Sparkles,
  Telescope,
  Waypoints,
} from "lucide-react"
import { Illustration } from "./Illustration"
import { Simulation } from "./Simulation"
import { labs } from "./labs"
import { names, stories } from "./stories"
import "./interactive.css"

export type ExperienceProps = {
  kind: "historias" | "laboratorio"
  index?: number
  go: (path: string) => void
  complete: (id: string, module: number, correct: boolean) => void
}

const icons = [
  Network,
  Waypoints,
  Footprints,
  Shapes,
  MessageSquareText,
  HandHelping,
  GraduationCap,
  Telescope,
  Columns2,
]

function Catalog({ kind, go }: ExperienceProps) {
  const reading = kind === "historias"
  return (
    <>
      <p className="eyebrow">
        {reading ? "La Psicología en acción" : "PsicoLab"}
      </p>
      <h1>{reading ? "PsicoHistorias" : "Experimentá las teorías"}</h1>
      <p className="xp-muted">
        {reading
          ? "Seis historias de ficción para pensar como estudiante de Psicología. Leé a tu ritmo y decidí con los personajes."
          : "Explorá modelos didácticos. Estas experiencias no son pruebas científicas ni instrumentos de diagnóstico."}
      </p>
      <div className="xp-grid">
        {reading
          ? stories.map((story, i) => (
              <button
                key={story.title}
                className="xp-card"
                onClick={() => go("historias/" + (i + 1))}
              >
                <Illustration story={story} number={i + 1} step={0} />
                <span className="xp-card-body">
                  <span className="xp-meta">
                    <span>Historia {i + 1}</span>
                    <span>
                      <Clock3 size={15} /> 4 min
                    </span>
                  </span>
                  <strong>{story.title}</strong>
                  <span className="xp-muted">{story.subtitle}</span>
                  <span className="xp-tail">
                    {story.author}
                    <ArrowRight size={18} />
                  </span>
                </span>
              </button>
            ))
          : labs.map((lab, i) => {
              const Icon = icons[i]
              return (
                <button
                  className="xp-card"
                  key={lab.title}
                  onClick={() => go("laboratorio/" + (i + 1))}
                >
                  <span className="xp-card-body">
                    <span className="xp-meta">
                      <span className="xp-emblem">
                        <Icon size={24} />
                      </span>
                      <span>
                        <Clock3 size={15} /> {i === 6 || i === 8 ? "6" : "3"}{" "}
                        min
                      </span>
                    </span>
                    <strong>{lab.title}</strong>
                    <span className="xp-muted">{lab.intro}</span>
                    <span className="xp-tail">
                      {lab.author}
                      <ChevronRight size={18} />
                    </span>
                  </span>
                </button>
              )
            })}
      </div>
    </>
  )
}

type RequiredExperience = Required<ExperienceProps>

function Comic({ index, go, complete }: RequiredExperience) {
  const story = stories[index - 1]
  const [step, setStep] = useState(0)
  const [still, setStill] = useState(false)
  const [choices, setChoices] = useState<Record<number, number>>({})
  const [recorded, setRecorded] = useState(false)
  const focus = useRef<HTMLDivElement>(null)
  const count = story.scenes.length
  const scene = story.scenes[step]
  const decision = scene?.decision
  const selected = choices[step]
  const finished = step === count
  function move(next: number) {
    if (next === count && !recorded) {
      const quiz = story.scenes[count - 1].decision
      complete(
        "historia-" + index,
        story.module,
        choices[count - 1] === quiz?.answer,
      )
      setRecorded(true)
    }
    if (next === 0 && finished) {
      setChoices({})
      setRecorded(false)
    }
    setStep(next)
    requestAnimationFrame(() => {
      focus.current?.focus({ preventScroll: true })
      focus.current?.scrollIntoView({ block: "nearest" })
    })
  }
  return (
    <div className={still ? "xp-still" : ""}>
      <div className="xp-heading">
        <span className="eyebrow">Ficción educativa · Historia {index}</span>
        <label className="xp-checkbox">
          <input
            type="checkbox"
            checked={still}
            onChange={(e) => setStill(e.target.checked)}
          />{" "}
          Sin animaciones
        </label>
      </div>
      <h1>{story.title}</h1>
      <p className="xp-muted">
        {story.author} · Apunte, pág. {story.page}
      </p>
      <div className="xp-bar" aria-hidden="true">
        {story.scenes.map((_, i) => (
          <span key={i} className={i <= step ? "xp-active" : ""} />
        ))}
      </div>
      <div
        ref={focus}
        tabIndex={-1}
        aria-label={finished ? "Cierre" : scene.label}
        role="group"
      >
        {finished ? (
          <section className="panel xp-stack">
            <span className="eyebrow">
              <Sparkles size={17} /> Cierre de la historia
            </span>
            <h2>{story.author}</h2>
            <p>{story.theory}</p>
            <div className="xp-row">
              {story.concepts.map((c) => (
                <span className="xp-chip" key={c}>
                  {c}
                </span>
              ))}
            </div>
            <h3>Pregunta de parcial</h3>
            <p>{story.exam}</p>
            <details>
              <summary>
                Compará tu explicación con una respuesta posible
              </summary>
              <p>{story.model}</p>
            </details>
            <div className="xp-row">
              <button
                className="btn"
                onClick={() => go("laboratorio/" + story.lab)}
              >
                <FlaskConical size={17} /> Probar en el laboratorio
              </button>
              <button
                className="btn secondary"
                onClick={() => go("estudiar/" + story.module)}
              >
                <BookOpen size={17} /> Ir al módulo {story.module}
              </button>
            </div>
          </section>
        ) : (
          <div key={step} className="xp-comic">
            <Illustration story={story} step={step} number={index} />
            <section className="xp-script xp-stack">
              <span className="eyebrow">
                Escena {step + 1} de {count}
              </span>
              <h2>{scene.label}</h2>
              {scene.dialogue.map(([person, words], i) => (
                <p className={"xp-line xp-person-" + person} key={i}>
                  <strong>{names[person]}</strong> {words}
                </p>
              ))}
            </section>
            {decision && (
              <div className="xp-quiz xp-stack">
                <h3>{decision.prompt}</h3>
                <div className="xp-options">
                  {decision.choices.map((option, i) => (
                    <button
                      key={option}
                      aria-pressed={selected === i}
                      onClick={() => setChoices({ ...choices, [step]: i })}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <div aria-live="polite">
                  {selected !== undefined && (
                    <p className="xp-answer">
                      <strong>
                        {selected === decision.answer
                          ? "Bien pensado. "
                          : "Revisá tu elección. "}
                      </strong>
                      {decision.feedback[selected]}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="xp-nav">
        <button
          className="btn secondary"
          disabled={step === 0}
          onClick={() => move(step - 1)}
        >
          <ArrowLeft size={16} /> Atrás
        </button>
        <button
          className="btn"
          disabled={!!decision && selected === undefined}
          onClick={() => move(finished ? 0 : step + 1)}
        >
          {finished
            ? "Volver a leer"
            : step === count - 1
              ? "Ver cierre"
              : "Siguiente"}{" "}
          {step === count - 1 ? <Check size={17} /> : <ArrowRight size={17} />}
        </button>
      </div>
      <details className="xp-transcript panel">
        <summary>
          <FileText size={17} /> Transcripción completa
        </summary>
        {story.scenes.map((s, i) => (
          <section className="xp-stack" key={s.label}>
            <h3>
              {i + 1}. {s.label}
            </h3>
            <p>
              <em>{s.description}</em>
            </p>
            {s.dialogue.map(([speaker, words], j) => (
              <p key={j}>
                <strong>{names[speaker]}. </strong>
                {words}
              </p>
            ))}
            {s.decision && (
              <>
                <p>{s.decision.prompt}</p>
                <ul>
                  {s.decision.choices.map((choice, j) => (
                    <li key={choice}>
                      {choice}{" "}
                      <strong>
                        {j === s.decision?.answer
                          ? "Respuesta correcta. "
                          : "Para revisar. "}
                      </strong>
                      {s.decision?.feedback[j]}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        ))}
        <section className="xp-stack">
          <h3>Cierre · {story.author}</h3>
          <p>{story.theory}</p>
          <p>{story.concepts.join(" · ")}</p>
          <strong>{story.exam}</strong>
          <p>{story.model}</p>
        </section>
      </details>
    </div>
  )
}

export default function Experiences(props: ExperienceProps) {
  const { kind, index, go } = props
  if (
    !index ||
    !Number.isInteger(index) ||
    index < 1 ||
    index > (kind === "historias" ? stories : labs).length
  ) {
    return (
      <div className="xp-view">
        <Catalog {...props} />
      </div>
    )
  }
  return (
    <div className="xp-view xp-reader" key={kind + index}>
      <button className="xp-back" onClick={() => go(kind)}>
        <ArrowLeft size={18} />{" "}
        {kind === "historias" ? "PsicoHistorias" : "Laboratorio"}
      </button>
      {kind === "historias" ? (
        <Comic {...props} index={index} />
      ) : (
        <Simulation {...props} index={index} />
      )}
    </div>
  )
}
