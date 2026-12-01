import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'

const TasksPage = () => {
  const [users, setUsers] = useState([])
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')

  const load = async () => {
    try {
      setError('')
      const [uRes, tRes] = await Promise.all([api.get('/api/users'), api.get('/api/tasks')])
      setUsers(uRes.data)
      setTasks(tRes.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  useEffect(() => {
    load()
  }, [])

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
    try {
      setError('')
      const res = await api.put(`/api/tasks/${id}`, data)
      setTasks((prev) => prev.map((t) => (t._id === id ? res.data : t)))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  const toggleStatus = (task) => updateTask(task._id, { status: 'Completed' })

  const deleteTask = async (id) => {
    try {
      setError('')
      await api.delete(`/api/tasks/${id}`)
      setTasks((prev) => prev.filter((t) => t._id !== id))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Tasks</h1>
          <p className="text-xs text-gray-600">Assign pickup and coordination tasks to users</p>
        </div>
        <span className="text-xs font-bold text-gray-700">Total Tasks: {tasks.length}</span>
      </div>

      {error && <p className="text-xs text-red-600 font-bold">{error}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-1">
          <TaskForm users={users} onAdd={addTask} />
        </div>
        <div className="lg:col-span-2">
          <h3 className="font-bold text-sm mb-2">All Tasks</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tasks.map((t) => (
              <TaskCard
                key={t._id}
                task={t}
                onUpdate={updateTask}
                onToggleStatus={toggleStatus}
                onDelete={deleteTask}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TasksPage
