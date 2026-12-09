// Solid green title banner at the top of each page.
export default function PageBanner({ title, children, actions }) {
  return (
    <section className="bg-teal-600 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <h1 className="text-4xl font-bold uppercase sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-lg font-medium">{children}</p>
        {actions && <div className="mt-8 flex flex-wrap gap-4">{actions}</div>}
      </div>
    </section>
  )
}
