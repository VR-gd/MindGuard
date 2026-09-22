import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'
import { tipGroups } from '../data/caregiverTips.js'

export default function CaregiverTips() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-stone-900">Tips for Caregivers</h1>
      <p className="mt-3 max-w-3xl text-stone-600">
        Caring for someone with dementia is demanding &mdash; emotionally and physically. These
        practical tips can help make daily caregiving a little easier, for both of you.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {tipGroups.map((group) => (
          <Card key={group.category} icon={group.icon} title={group.category}>
            <ul className="list-disc space-y-1 pl-5 text-sm">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="mt-12 rounded-xl border border-stone-200 bg-white p-6 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-stone-900">Want extra support day-to-day?</h2>
        <p className="mt-2 text-sm text-stone-600">
          See our companion app and the ZenTag safety tracker on the Get Support page.
        </p>
        <Link
          to="/get-support"
          className="mt-4 inline-block rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
        >
          Get Support
        </Link>
      </div>
    </div>
  )
}
