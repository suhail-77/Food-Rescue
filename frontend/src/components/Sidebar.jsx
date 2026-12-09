import React from 'react'
import { NavLink } from 'react-router-dom'

const LINKS = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/donations', label: 'Donations' },
  { to: '/users', label: 'Users' },
  { to: '/tasks', label: 'Tasks' },
  { to: '/about', label: 'About' },
  { to: '/settings', label: 'Settings' },
]

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded text-sm font-medium ${
      isActive
        ? 'bg-emerald-100 text-emerald-800 font-semibold'
        : 'text-gray-700 hover:bg-gray-100'
    }`

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:block w-52 bg-white border-r border-gray-200 p-4 shrink-0">
        <p className="text-xs font-semibold uppercase text-gray-400 px-3 mb-2">Menu</p>
        <nav className="space-y-1">
          {LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Mobile simple nav bar */}
      <nav className="md:hidden flex flex-wrap gap-2 bg-white border-b border-gray-200 px-4 py-2">
        {LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `px-2.5 py-1 rounded text-xs font-medium ${
                isActive ? 'bg-emerald-700 text-white' : 'bg-gray-100 text-gray-700'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </>
  )
}

export default Sidebar
