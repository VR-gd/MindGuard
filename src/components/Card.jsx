export default function Card({ title, icon, children, className = '' }) {
  return (
    <div className={`rounded-xl border border-stone-200 bg-white p-6 shadow-sm ${className}`}>
      {(icon || title) && (
        <div className="mb-3 flex items-center gap-2">
          {icon && (
            <span aria-hidden="true" className="text-2xl">
              {icon}
            </span>
          )}
          {title && <h3 className="text-lg font-semibold text-stone-900">{title}</h3>}
        </div>
      )}
      <div className="text-stone-600">{children}</div>
    </div>
  )
}
