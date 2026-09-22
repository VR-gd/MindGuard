import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'

export default function Home() {
  return (
    <div>
      <section className="bg-gradient-to-b from-teal-50 to-stone-50">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <h1 className="text-3xl font-bold text-stone-900 sm:text-5xl">
            Understanding Dementia, Together
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-600">
            Clear, plain-language information about dementia types, stages, and symptoms &mdash;
            plus practical guidance for the caregivers supporting them.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/types-stages"
              className="rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-800"
            >
              Learn the Basics
            </Link>
            <Link
              to="/caregiver-tips"
              className="rounded-lg border border-teal-700 px-6 py-3 text-sm font-semibold text-teal-700 hover:bg-teal-50"
            >
              Caregiver Tips
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-stone-900">What is dementia?</h2>
        <p className="mt-3 max-w-3xl text-stone-600">
          Dementia is not a single disease &mdash; it&apos;s a general term for a decline in
          memory, thinking, and reasoning severe enough to interfere with daily life. It results
          from damage to brain cells, and different underlying causes lead to different forms of
          dementia, each with its own pattern of symptoms and progression.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <Link to="/types-stages">
            <Card icon="🧩" title="Types & Stages">
              Explore the major forms of dementia and how symptoms typically progress over time.
            </Card>
          </Link>
          <Link to="/symptoms">
            <Card icon="🧠" title="Symptoms">
              Recognize cognitive, behavioral, and physical signs to watch for.
            </Card>
          </Link>
          <Link to="/caregiver-tips">
            <Card icon="🤝" title="Caregiver Tips">
              Practical, day-to-day guidance for supporting a loved one with dementia.
            </Card>
          </Link>
        </div>
      </section>
    </div>
  )
}
