import Card from '../components/Card.jsx'
import { dementiaTypes, stages } from '../data/dementiaTypes.js'

export default function TypesStages() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">Types & Stages of Dementia</h1>
      <p className="mt-3 max-w-3xl text-stone-600">
        Dementia takes several forms, and each person&apos;s experience progresses at its own
        pace. The overview below is general and educational &mdash; a doctor can give guidance
        specific to an individual.
      </p>

      <h2 className="mt-12 text-xl font-semibold text-stone-900">Common Forms of Dementia</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dementiaTypes.map((type) => (
          <Card key={type.name} icon={type.icon} title={type.name}>
            {type.description}
          </Card>
        ))}
      </div>

      <h2 className="mt-16 text-xl font-semibold text-stone-900">General Stage Progression</h2>
      <p className="mt-2 max-w-3xl text-stone-600">
        Many caregivers find it helpful to think of dementia progressing in three broad phases.
        Not everyone follows this pattern exactly, and the pace varies widely.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {stages.map((stage) => (
          <Card key={stage.name} icon={stage.icon} title={stage.name}>
            <p className="mb-3 font-medium text-stone-700">{stage.summary}</p>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {stage.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  )
}
