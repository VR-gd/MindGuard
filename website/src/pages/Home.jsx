import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'
import PageBanner from '../components/PageBanner.jsx'

export default function Home() {
  return (
    <div>
      <PageBanner
        title="Understanding Dementia, Together"
        actions={
          <>
            <Link
              to="/types-stages"
              className="rounded-lg border-2 border-white bg-white px-6 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-50"
            >
              Learn the Basics
            </Link>
            <Link
              to="/caregiver-tips"
              className="rounded-lg border-2 border-white px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Caregiver Tips
            </Link>
          </>
        }
      >
        Clear, plain-language information about dementia types, stages, and symptoms &mdash; plus
        practical guidance for the caregivers supporting them.
      </PageBanner>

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
            <Card title="Types & Stages">
              Explore the major forms of dementia and how symptoms typically progress over time.
            </Card>
          </Link>
          <Link to="/symptoms">
            <Card title="Symptoms">
              Recognize cognitive, behavioral, and physical signs to watch for.
            </Card>
          </Link>
          <Link to="/caregiver-tips">
            <Card title="Caregiver Tips">
              Practical, day-to-day guidance for supporting a loved one with dementia.
            </Card>
          </Link>
        </div>
      </section>
    </div>
  )
}
