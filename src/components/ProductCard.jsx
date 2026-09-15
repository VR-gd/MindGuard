// Dummy storefront card. No real checkout — buttons are inert placeholders
// for a future purchase flow.
export default function ProductCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
      <div className="flex h-40 items-center justify-center bg-teal-50 text-6xl" aria-hidden="true">
        🏷️
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-stone-900">ZenTag</h3>
          <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-medium text-teal-800">
            Demo product
          </span>
        </div>
        <p className="mt-2 text-sm text-stone-600">
          A wearable safety tag that helps caregivers locate and check on a loved one living with
          dementia &mdash; wander alerts, GPS check-ins, and quick caregiver contact, all from one
          lightweight tag.
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-semibold text-stone-900">$49.00</span>
          <span className="text-xs text-stone-400">one-time device cost</span>
        </div>
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className="flex-1 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
          >
            Buy Now
          </button>
          <button
            type="button"
            onClick={(e) => e.preventDefault()}
            className="flex-1 rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-50"
          >
            Add to Cart
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-stone-400">
          Demo only &mdash; checkout is not yet connected.
        </p>
      </div>
    </div>
  )
}
