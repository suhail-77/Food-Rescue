import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'

const TasksPage = () => {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [users, setUsers] = useState([])
  const [donations, setDonations] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [pickupLocation, setPickupLocation] = useState('')
  const [donationId, setDonationId] = useState('')
  const [userId, setUserId] = useState('')
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.get('/api/tasks'), api.get('/api/users'), api.get('/api/donations')])
      .then(([tRes, uRes, dRes]) => {
        setTasks(Array.isArray(tRes.data) ? tRes.data : [])
        setUsers(Array.isArray(uRes.data) ? uRes.data : [])
        setDonations(Array.isArray(dRes.data) ? dRes.data : [])
      })
      .catch((err) => setError(err.response?.data?.message || err.message))
  }, [])

  const canCreate = user?.role === 'Donor' || user?.role === 'NGO' || user?.role === 'Admin'

  const handleAddTask = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('description', description)
      formData.append('pickupLocation', pickupLocation)
      formData.append('status', 'Pending')
      if (donationId) formData.append('donationId', donationId)
      if (userId) formData.append('userId', userId)
      if (file) formData.append('attachment', file)

      const res = await api.post('/api/tasks', formData)
      setTasks((prev) => [res.data, ...prev])
      setTitle('')
      setDescription('')
      setPickupLocation('')
      setDonationId('')
      setUserId('')
      setFile(null)
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const markCompleted = async (id) => {
    setError('')
    try {
      const res = await api.put(`/api/tasks/${id}`, { status: 'Completed' })
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const deleteTask = async (id) => {
    if (!window.confirm('Delete this task?')) return
    setError('')
    try {
      await api.delete(`/api/tasks/${id}`)
      setTasks((prev) => prev.filter((t) => t._id !== id))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Tasks & Pickups</h1>
        <p className="text-sm text-gray-500">Coordinate volunteer food pickups ({tasks.length} total)</p>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded text-sm">
          {error}
        </div>
      )}

      {canCreate && (
        <form onSubmit={handleAddTask} className="bg-white border border-gray-200 rounded-lg p-5 space-y-3">
          <h2 className="font-semibold text-gray-800">Create Task</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              required
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <input
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              placeholder="Pickup location"
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            />
            <select
              value={donationId}
              onChange={(e) => setDonationId(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            >
              <option value="">Select donation (optional)</option>
              {donations.map((d) => (
                <option key={d._id} value={d._id}>{d.foodItem} ({d.quantityKg} kg)</option>
              ))}
            </select>
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm"
            >
              <option value="">Assign volunteer (optional)</option>
              {users.map((u) => (
                <option key={u._id} value={u._id}>{u.name} ({u.role})</option>
              ))}
            </select>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="border border-gray-300 rounded px-3 py-1.5 text-xs"
            />
          </div>
          <button
            type="submit"
            className="bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium px-4 py-2 rounded"
          >
            Add Task
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map((t) => (
          <div key={t._id} className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
            {t.attachmentUrl && (
              <img src={t.attachmentUrl} alt={t.title} className="w-full h-36 object-cover" />
            )}
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm text-gray-800">{t.title}</h3>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                    {t.status}
                  </span>
                </div>
                {t.description && <p className="text-xs text-gray-600">{t.description}</p>}
                {t.pickupLocation && <p className="text-xs text-gray-500">Location: {t.pickupLocation}</p>}
                {t.userId?.name && <p className="text-xs text-emerald-700">Volunteer: {t.userId.name}</p>}
              </div>

              <div className="flex gap-2 pt-2 border-t border-gray-100 text-xs">
                {t.status !== 'Completed' && (
                  <button
                    type="button"
                    onClick={() => markCompleted(t._id)}
                    className="bg-emerald-700 text-white px-3 py-1 rounded font-medium"
                  >
                    Mark Completed
                  </button>
                )}
                {canCreate && (
                  <button
                    type="button"
                    onClick={() => deleteTask(t._id)}
                    className="bg-red-50 text-red-700 px-3 py-1 rounded font-medium"
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TasksPage
