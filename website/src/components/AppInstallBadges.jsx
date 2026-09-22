// Placeholder install links. TODO: replace href="#" with real App Store /
// Google Play listing URLs once the companion app is published.
export default function AppInstallBadges() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        aria-disabled="true"
        className="flex items-center gap-3 rounded-lg border border-stone-300 bg-stone-900 px-5 py-3 text-white transition-opacity hover:opacity-90"
      >
        <span aria-hidden="true" className="text-2xl"></span>
        <span className="text-left leading-tight">
          <span className="block text-xs text-stone-300">Download on the</span>
          <span className="block text-base font-semibold">App Store</span>
        </span>
      </a>

      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        aria-disabled="true"
        className="flex items-center gap-3 rounded-lg border border-stone-300 bg-stone-900 px-5 py-3 text-white transition-opacity hover:opacity-90"
      >
        <span aria-hidden="true" className="text-2xl">▶</span>
        <span className="text-left leading-tight">
          <span className="block text-xs text-stone-300">GET IT ON</span>
          <span className="block text-base font-semibold">Google Play</span>
        </span>
      </a>

      <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-500">
        Coming soon &mdash; preview links
      </span>
    </div>
  )
}
