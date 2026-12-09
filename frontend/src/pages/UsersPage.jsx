import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'

const UsersPage = () => {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [roleFilter, setRoleFilter] = useState('All')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Donor',
    organizationName: '',
  })
  const [error, setError] = useState('')

  useEffect(() => {
    api
      .get('/api/users')
      .then((res) => setUsers(Array.isArray(res.data) ? res.data : []))
      .catch((err) => setError(err.response?.data?.message || err.message))
  }, [])

  const isAdmin = user?.role === 'Admin'

  const handleAddUser = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/api/users', formData)
      setUsers((prev) => [res.data, ...prev])
      setFormData({ name: '', email: '', password: '', role: 'Donor', organizationName: '' })
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return
    setError('')
    try {
      await api.delete(`/api/users/${id}`)
      setUsers((prev) => prev.filter((u) => u._id !== id))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const filtered = users.filter((u) => roleFilter === 'All' || u.role === roleFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Users</h1>
          <p className="text-sm text-gray-500">Registered Donors, NGOs, Volunteers, and Admins ({users.length})</p>
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="border border-gray-300 bg-white rounded px-3 py-2 text-sm w-44"
        >
          <option value="All">All Roles</option>
          <option value="Donor">Donor</option>
          <option value="NGO">NGO</option>
          <option value="Volunteer">Volunteer</option>
          <option value="Admin">Admin</option>
        </select>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded text-sm">
          {error}
        </div>
      )}

      {isAdmin && (
        <form onSubmit={handleAddUser} className="bg-white border border-gray-200 rounded-lg p-5 space-y-3">
          <h2 className="font-semibold text-gray-800">Add User (Admin)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Full name"
              required
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Email"
              required
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Password (min 6)"
              required
              minLength={6}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            >
              <option value="Donor">Donor</option>
              <option value="NGO">NGO</option>
              <option value="Volunteer">Volunteer</option>
              <option value="Admin">Admin</option>
            </select>
            <input
              value={formData.organizationName}
              onChange={(e) => setFormData({ ...formData, organizationName: e.target.value })}
              placeholder="Organization (optional)"
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium px-4 py-2 rounded"
          >
            Add User
          </button>
        </form>
      )}

      <div className="bg-white border border-gray-200 rounded-lg overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Organization</th>
              {isAdmin && <th className="px-4 py-3 text-right">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filtered.map((u) => (
              <tr key={u._id}>
                <td className="px-4 py-3 font-medium text-gray-800">{u.name}</td>
                <td className="px-4 py-3 text-gray-600">{u.email}</td>
                <td className="px-4 py-3">
                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-medium">
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">{u.organizationName || '—'}</td>
                {isAdmin && (
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(u._id)}
                      className="text-xs text-red-600 hover:underline font-medium"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UsersPage
