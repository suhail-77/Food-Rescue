import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    isActive ? 'underline font-semibold' : 'hover:underline'

  return (
    <nav className="bg-sky-500 text-white px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-lg font-bold">
        Hyperlocal Food Rescue
      </Link>
      <div className="flex items-center gap-5 text-sm">
        <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/donations" className={linkClass}>Donations</NavLink>
        <NavLink to="/users" className={linkClass}>Users</NavLink>
        <NavLink to="/tasks" className={linkClass}>Tasks</NavLink>
        <NavLink to="/settings" className={linkClass}>Settings</NavLink>
        <Link
          to="/login"
          className="bg-white text-sky-600 font-bold px-3 py-1 rounded text-xs"
        >
          LOGIN
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
