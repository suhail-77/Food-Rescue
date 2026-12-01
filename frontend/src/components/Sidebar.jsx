import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    isActive
      ? 'block py-1 font-bold text-blue-600 underline text-sm'
      : 'block py-1 text-gray-700 hover:underline text-sm'

  return (
    <aside className="w-44 bg-gray-100 p-4 min-h-screen">
      <h2 className="text-xs font-bold text-gray-800 uppercase mb-3">Menu</h2>
      <div className="flex flex-col gap-2">
        <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/donations" className={linkClass}>Donations</NavLink>
        <NavLink to="/users" className={linkClass}>Users</NavLink>
        <NavLink to="/tasks" className={linkClass}>Tasks</NavLink>
        <NavLink to="/settings" className={linkClass}>Settings</NavLink>
        <NavLink to="/crash" className={linkClass}>Test Crash</NavLink>
        <NavLink to="/login" className={linkClass}>Login</NavLink>
      </div>
    </aside>
  )
}

export default Sidebar
