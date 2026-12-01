import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import DonationCard from '../components/DonationCard'
import UserForm from '../components/UserForm'
import TaskForm from '../components/TaskForm'
import UserCard from '../components/UserCard'
import TaskCard from '../components/TaskCard'

const DashBoard = () => {
  const [users, setUsers] = useState([])
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.get('/api/users'), api.get('/api/tasks')])
      .then(([uRes, tRes]) => {
        setUsers(uRes.data)
        setTasks(tRes.data)
      })
      .catch((err) => setError(err.response?.data?.message || err.message))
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
    const res = await api.put(`/api/users/${id}`, data)
    setUsers((prev) => prev.map((u) => (u._id === id ? res.data : u)))
  }

  const deleteUser = async (id) => {
    await api.delete(`/api/users/${id}`)
    setUsers((prev) => prev.filter((u) => u._id !== id))
  }

  const addTask = async (data) => {
    try {
      setError('')
      const res = await api.post('/api/tasks', data)
      setTasks((prev) => [res.data, ...prev])
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const updateTask = async (id, data) => {
    const res = await api.put(`/api/tasks/${id}`, data)
    setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)))
  }

  const deleteTask = async (id) => {
    await api.delete(`/api/tasks/${id}`)
    setTasks((prev) => prev.filter((t) => t._id !== id))
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Dashboard</h1>
      <div className="flex flex-wrap gap-8">
        <div>
          <p className="text-xs text-gray-600">Total Donations</p>
          <p className="text-xl font-bold">128</p>
        </div>
        <div>
          <p className="text-xs text-gray-600">Total Users</p>
          <p className="text-xl font-bold">{users.length}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600">Total Tasks</p>
          <p className="text-xl font-bold">{tasks.length}</p>
        </div>
        <div>
          <p className="text-xs text-gray-600">Pickup Rate</p>
          <p className="text-xl font-bold">96%</p>
        </div>
      </div>

      {error && <p className="text-xs text-red-600 font-bold">{error}</p>}

      <div className="flex flex-wrap gap-8">
        <UserForm onAdd={addUser} />
        <TaskForm users={users} onAdd={addTask} />
      </div>

      <div>
        <h2 className="text-base font-bold mb-2">Users</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {users.map((user) => (
            <UserCard key={user._id} user={user} onUpdate={updateUser} onDelete={deleteUser} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-base font-bold mb-2">Tasks</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onUpdate={updateTask}
              onToggleStatus={(t) => updateTask(t._id, { status: 'Completed' })}
              onDelete={deleteTask}
            />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-base font-bold mb-2">Featured Donations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <DonationCard Title="SURPLUS BAKERY LOAVES" DonationId="DON-101" Category="Bakery & Bread" />
          <DonationCard Title="COOKED RICE & CURRY" DonationId="DON-102" Category="Cooked Meals" />
          <DonationCard Title="FRESH PRODUCE BOX" DonationId="DON-103" Category="Fresh Produce" />
        </div>
      </div>
    </div>
  )
}

export default DashBoard
