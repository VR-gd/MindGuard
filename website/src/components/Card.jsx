export default function Card({ title, children, className = '' }) {
  return (
    <div className={`h-full rounded-lg border border-stone-200 bg-white p-6 ${className}`}>
      {title && <h3 className="mb-3 text-lg font-semibold text-stone-900">{title}</h3>}
      <div className="text-stone-600">{children}</div>
    </div>
  )
}
