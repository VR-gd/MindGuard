import Card from '../components/Card.jsx'
import { symptomGroups } from '../data/symptoms.js'

export default function Symptoms() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">Symptoms to Watch For</h1>
      <p className="mt-3 max-w-3xl text-stone-600">
        Symptoms vary by dementia type and stage, but they generally fall into a few categories.
        Noticing a pattern &mdash; rather than a single incident &mdash; is usually the more
        meaningful signal.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {symptomGroups.map((group) => (
          <Card key={group.category} icon={group.icon} title={group.category}>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-teal-200 bg-teal-50 p-6">
        <h2 className="text-lg font-semibold text-teal-900">When to see a doctor</h2>
        <p className="mt-2 text-sm text-teal-800">
          If memory loss or confusion is affecting daily life, work, or relationships &mdash; or
          if symptoms are getting worse over weeks or months &mdash; it&apos;s worth scheduling an
          evaluation with a healthcare provider. Early assessment can help identify treatable
          causes and open up more support and planning options.
        </p>
      </div>
    </div>
  )
}
