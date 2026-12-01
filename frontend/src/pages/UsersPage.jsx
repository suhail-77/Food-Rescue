import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import UserForm from '../components/UserForm'
import UserCard from '../components/UserCard'

const UsersPage = () => {
  const [users, setUsers] = useState([])
  const [error, setError] = useState('')

  const load = async () => {
    try {
      setError('')
      const res = await api.get('/api/users')
      setUsers(res.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const addUser = async (data) => {
    try {
      setError('')
      const res = await api.post('/api/users', data)
      setUsers((prev) => [res.data, ...prev])
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const updateUser = async (id, data) => {
    try {
      setError('')
      const res = await api.put(`/api/users/${id}`, data)
      setUsers((prev) => prev.map((u) => (u._id === id ? res.data : u)))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const deleteUser = async (id) => {
    try {
      setError('')
      await api.delete(`/api/users/${id}`)
      setUsers((prev) => prev.filter((u) => u._id !== id))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Users</h1>
          <p className="text-xs text-gray-600">Manage registered donors, NGOs, and volunteers</p>
        </div>
        <span className="text-xs font-bold text-gray-700">Total Users: {users.length}</span>
      </div>

      {error && <p className="text-xs text-red-600 font-bold">{error}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-1">
          <UserForm onAdd={addUser} />
        </div>
        <div className="lg:col-span-2">
          <h3 className="font-bold text-sm mb-2">All Users</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {users.map((u) => (
              <UserCard key={u._id} user={u} onUpdate={updateUser} onDelete={deleteUser} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default UsersPage
