import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { getDonationImage } from '../config/foodImages'

const DashBoard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [donations, setDonations] = useState([])
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([
      api.get('/api/stats'),
      api.get('/api/donations'),
      api.get('/api/tasks'),
    ])
      .then(([sRes, dRes, tRes]) => {
        setStats(sRes.data)
        setDonations(Array.isArray(dRes.data) ? dRes.data : [])
        setTasks(Array.isArray(tRes.data) ? tRes.data : [])
      })
      .catch((err) => setError(err.response?.data?.message || err.message))
  }, [])

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome, {user?.name} ({user?.role}). Monitor food donations and pickup tasks.
          </p>
        </div>
        <Link
          to="/donations"
          className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium px-4 py-2 rounded w-fit"
        >
          + Create Donation
        </Link>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded text-sm">
          {error}
        </div>
      )}

      {/* Simple Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">Total Donations</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{stats?.totalDonations ?? 0}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">Available</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{stats?.availableDonations ?? 0}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">Total Users</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{stats?.totalUsers ?? 0}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">NGOs</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{stats?.totalNGOs ?? 0}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">Volunteers</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{stats?.totalVolunteers ?? 0}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="text-xs text-gray-500">Completed Pickups</p>
          <p className="text-2xl font-bold text-emerald-700 mt-1">{stats?.completedPickups ?? 0}</p>
        </div>
      </div>

      {/* Recent Donations */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Recent Donations</h2>
          <Link to="/donations" className="text-xs text-emerald-700 hover:underline font-medium">
            View All
          </Link>
        </div>

        {donations.length === 0 ? (
          <p className="text-sm text-gray-500">No donations yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {donations.slice(0, 6).map((d) => (
              <div key={d._id} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                <img
                  src={getDonationImage(d)}
                  alt={d.foodItem}
                  className="w-full h-36 object-cover bg-gray-100"
                />
                <div className="p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-sm text-gray-800 truncate">{d.foodItem}</h3>
                    <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                      {d.status || 'Available'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {d.category} • {d.quantityKg} kg
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Tasks */}
      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Recent Tasks</h2>
          <Link to="/tasks" className="text-xs text-emerald-700 hover:underline font-medium">
            View All
          </Link>
        </div>
        {tasks.length === 0 ? (
          <p className="text-sm text-gray-500">No tasks found.</p>
        ) : (
          <ul className="divide-y divide-gray-200 text-sm">
            {tasks.slice(0, 5).map((t) => (
              <li key={t._id} className="py-2 flex items-center justify-between gap-2">
                <span className="font-medium text-gray-800 truncate">{t.title}</span>
                <span className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                  {t.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default DashBoard
