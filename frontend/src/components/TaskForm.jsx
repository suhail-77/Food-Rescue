import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import taskSchema from '../lib/taskSchema'

const TaskForm = ({ users = [], onAdd }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: '', description: '', status: 'Pending', userId: '' },
  })

  const submit = async (data) => {
    if (onAdd) await onAdd(data)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-2 w-full max-w-sm">
      <h3 className="font-bold text-base">Add Task</h3>
      <input {...register('title')} placeholder="Enter task title" className="border-b border-gray-400 py-1.5 text-sm outline-none" />
      {errors.title && <p className="text-red-600 text-xs">{errors.title.message}</p>}

      <input {...register('description')} placeholder="Enter description" className="border-b border-gray-400 py-1.5 text-sm outline-none" />
      {errors.description && <p className="text-red-600 text-xs">{errors.description.message}</p>}

      <select {...register('status')} className="border-b border-gray-400 py-1.5 text-sm bg-white outline-none">
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>
      {errors.status && <p className="text-red-600 text-xs">{errors.status.message}</p>}

      <select {...register('userId')} className="border-b border-gray-400 py-1.5 text-sm bg-white outline-none">
        <option value="">Assign to user...</option>
        {users.map((u) => (
          <option key={u._id} value={u._id}>{u.name}</option>
        ))}
      </select>
      {errors.userId && <p className="text-red-600 text-xs">{errors.userId.message}</p>}

      <button type="submit" className="bg-blue-600 text-white py-1.5 px-4 text-sm font-bold self-start mt-1">
        Add Task
      </button>
    </form>
  )
}

export default TaskForm
