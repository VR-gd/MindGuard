import PageBanner from '../components/PageBanner.jsx'
import { Link } from 'react-router-dom'
import Card from '../components/Card.jsx'
import AppInstallBadges from '../components/AppInstallBadges.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function GetSupport() {
  return (
    <>
      <PageBanner title="Get Support">
        Beyond information, we&apos;re building tools to make day-to-day caregiving easier. This
        page previews what&apos;s coming &mdash; the links below are demo placeholders.
      </PageBanner>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-stone-900">MindGuard Companion App</h2>
        <p className="mt-2 max-w-2xl text-stone-600">
          Daily routine reminders, symptom journaling, and quick access to caregiver tips &mdash;
          right from your phone.
        </p>
        <div className="mt-6">
          <AppInstallBadges />
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-xl font-semibold text-stone-900">Patient Safety Tracking</h2>
        <p className="mt-2 max-w-2xl text-stone-600">
          ZenTag is a lightweight wearable that helps caregivers keep track of a loved one&apos;s
          location and well-being.
        </p>
        <Link to="/monitor" className="mt-3 inline-block font-semibold text-teal-700 underline">
          Open the Live Monitor
        </Link>
        <div className="mt-6 max-w-sm">
          <ProductCard />
        </div>
      </section>

      <section className="mt-16 grid gap-6 sm:grid-cols-2">
        <Card title="Find Local Resources">
          Search for memory care specialists, support groups, and adult day programs in your
          area through your local Area Agency on Aging or healthcare provider.
        </Card>
        <Card title="Support Groups">
          Connecting with other caregivers &mdash; online or in person &mdash; can make a real
          difference. Ask your doctor or a local hospital for referrals.
        </Card>
      </section>
      </div>
    </>
  )
}
