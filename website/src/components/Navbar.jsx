import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/types-stages', label: 'Types & Stages' },
  { to: '/symptoms', label: 'Symptoms' },
  { to: '/caregiver-tips', label: 'Caregiver Tips' },
  { to: '/get-support', label: 'Get Support' },
  { to: '/monitor', label: 'Live Monitor' },
]

function linkClasses({ isActive }) {
  return [
    'block border-b-4 px-3 py-2 font-display text-sm font-bold uppercase transition-colors',
    isActive
      ? 'border-teal-600 text-white'
      : 'border-transparent text-stone-200 hover:border-teal-600 hover:text-white',
  ].join(' ')
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-stone-800">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <NavLink to="/" className="flex items-center gap-2 font-display text-xl font-bold uppercase text-white">
          MindGuard
        </NavLink>

        <button
          type="button"
          className="rounded-md p-2 text-white hover:bg-stone-700 sm:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-current" />
          <span className="mt-1.5 block h-0.5 w-6 bg-current" />
          <span className="mt-1.5 block h-0.5 w-6 bg-current" />
        </button>

        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={linkClasses} end={link.to === '/'}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-stone-700 px-4 py-3 sm:hidden">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={linkClasses}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
