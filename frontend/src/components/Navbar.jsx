import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <header className="bg-emerald-700 text-white px-6 py-3 flex items-center justify-between">
      <Link to="/dashboard" className="text-lg font-bold tracking-tight">
        Hyperlocal Food Rescue
      </Link>

      <div className="flex items-center gap-3 text-sm">
        {user ? (
          <>
            <span className="hidden sm:inline">
              {user.name} ({user.role})
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="bg-white text-emerald-800 font-medium px-3 py-1 rounded hover:bg-emerald-50"
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-white text-emerald-800 font-medium px-3 py-1 rounded hover:bg-emerald-50"
          >
            Sign In
          </Link>
        )}
      </div>
    </header>
  )
}

export default Navbar
