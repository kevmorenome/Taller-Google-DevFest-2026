import { useState } from 'react'
import { FlaskConical } from 'lucide-react'
import type {
  ReportActivity as Activity,
  ResultsActivity,
  ScenarioActivity,
  ThresholdActivity,
} from '../../../models/conferences/TechnicalReport.model'
import { normalizeSearch } from '../../../utils/search'
import styles from './ReportActivity.module.css'

interface OptionButtonsProps {
  label: string
  options: string[]
  selected: number
  onSelect: (index: number) => void
}

function OptionButtons({ label, options, selected, onSelect }: OptionButtonsProps) {
  return (
    <div className={styles.options} role="group" aria-label={label}>
      {options.map((option, index) => (
        <button
          type="button"
          key={option}
          aria-pressed={index === selected}
          onClick={() => onSelect(index)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

function Scenarios({ activity }: { activity: ScenarioActivity }) {
  const [selected, setSelected] = useState(0)
  const scenario = activity.scenarios[selected]
  return (
    <>
      <OptionButtons
        label="Escenarios"
        options={activity.scenarios.map(({ label }) => label)}
        selected={selected}
        onSelect={setSelected}
      />
      <div className={styles.panel} aria-live="polite">
        <h4>{scenario.title}</h4>
        <p>{scenario.description}</p>
        <dl className={styles.facts}>
          {scenario.facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}

function Threshold({ activity }: { activity: ThresholdActivity }) {
  const [selected, setSelected] = useState(0)
  const [threshold, setThreshold] = useState(activity.initialThreshold)
  const { message, options } = activity.examples[selected]
  const words = normalizeSearch(message).split(/[^\p{L}]+/u)
  const match = activity.keywords.find(({ word }) => words.includes(normalizeSearch(word)))
  const best = options.reduce((winner, option) =>
    option.probability > winner.probability ? option : winner,
  )
  const accept = best.probability >= threshold

  return (
    <>
      <OptionButtons
        label="Frases de ejemplo"
        options={activity.examples.map(({ label }) => label)}
        selected={selected}
        onSelect={setSelected}
      />
      <div className={styles.panel}>
        <p className={styles.message}>«{message}»</p>
        <div className={styles.comparison}>
          <div>
            <h4>Regla por palabras clave</h4>
            <p>Busca {activity.keywords.map(({ word }) => `«${word}»`).join(' o ')}.</p>
            <p className={styles.outcome} role="status">
              {match
                ? `${match.label} por coincidencia con «${match.word}».`
                : 'Sin clasificación. La frase carece de las palabras configuradas.'}
            </p>
          </div>
          <div>
            <h4>Clasificación por intención</h4>
            <ul className={styles.probabilities} aria-label="Probabilidades del ejemplo">
              {options.map(({ label, probability }) => (
                <li key={label}>
                  <span>{label}</span>
                  <span>{probability} %</span>
                </li>
              ))}
            </ul>
            <label className={styles.threshold}>
              <span>
                Umbral mínimo <strong>{threshold} %</strong>
              </span>
              <input
                type="range"
                min="0"
                max="100"
                value={threshold}
                aria-valuetext={threshold + ' por ciento'}
                onChange={(event) => setThreshold(event.target.valueAsNumber)}
              />
            </label>
            <p className={styles.outcome} role="status">
              {accept
                ? `La interfaz acepta «${best.label}» con ${best.probability} % de confianza.`
                : 'La interfaz pide aclaración porque ninguna opción alcanza el umbral.'}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

function Results({ activity }: { activity: ResultsActivity }) {
  const [selected, setSelected] = useState(0)
  const series = activity.series[selected]
  return (
    <>
      <OptionButtons
        label="Series de resultados"
        options={activity.series.map(({ label }) => label)}
        selected={selected}
        onSelect={setSelected}
      />
      <div className={styles.panel} aria-live="polite">
        <p>{series.note}</p>
        <ul className={styles.bars} aria-label="Casos aprobados por ejecución">
          {series.points.map(({ label, passed, total, mean, interval }) => (
            <li key={label}>
              <div>
                <strong>{label}</strong>
                <span>
                  {passed} de {total} aprobadas
                </span>
              </div>
              <progress value={passed} max={total} aria-label={label + ', casos aprobados'} />
              <p>
                Media GEval {mean}
                {interval && ' · IC 95 % ' + interval}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export function ReportActivity({ activity }: { activity: Activity }) {
  return (
    <div className={styles.activity}>
      <div className={styles.head}>
        <FlaskConical size={22} aria-hidden="true" />
        <div>
          <h3>{activity.title}</h3>
          <p>{activity.description}</p>
        </div>
      </div>
      {activity.kind === 'scenarios' && <Scenarios activity={activity} />}
      {activity.kind === 'threshold' && <Threshold activity={activity} />}
      {activity.kind === 'results' && <Results activity={activity} />}
    </div>
  )
}
