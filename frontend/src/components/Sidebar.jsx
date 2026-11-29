import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'block px-2 py-1 border border-gray-400 bg-white font-semibold rounded text-sm'
      : 'block px-2 py-1 text-gray-700 hover:underline text-sm'

  return (
    <aside className="w-44 bg-gray-100 border-r border-gray-200 p-4 min-h-screen">
      <h2 className="text-xs font-bold text-gray-800 uppercase mb-3">Menu</h2>
      <div className="flex flex-col gap-2">
        <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/donations" className={linkClass}>Donations</NavLink>
        <NavLink to="/settings" className={linkClass}>Settings</NavLink>
        <NavLink to="/crash" className={linkClass}>Test Crash</NavLink>
        <NavLink to="/login" className={linkClass}>Login</NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
