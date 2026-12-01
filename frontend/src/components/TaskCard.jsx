import React, { useState } from 'react'

const TaskCard = ({ task, onUpdate, onToggleStatus, onDelete }) => {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description || '')
  const [status, setStatus] = useState(task.status)

  const save = async () => {
    if (onUpdate) await onUpdate(task._id, { title, description, status })
    setEditing(false)
  }

  return (
    <div className="py-2">
      {editing ? (
        <div className="flex flex-col gap-1">
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="border-b border-gray-400 text-sm outline-none" />
          <input value={description} onChange={(e) => setDescription(e.target.value)} className="border-b border-gray-400 text-xs outline-none" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="border-b border-gray-400 text-xs bg-white outline-none">
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
          <div className="flex gap-3 mt-1">
            <button type="button" onClick={save} className="text-xs text-blue-600 font-semibold hover:underline">Save</button>
            <button type="button" onClick={() => setEditing(false)} className="text-xs text-gray-600 hover:underline">Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <h4 className="font-bold text-sm">{task.title}</h4>
          {task.description && <p className="text-xs text-gray-600">{task.description}</p>}
          <p className="text-xs text-gray-500">
            {task.status}{task.userId?.name ? ` • ${task.userId.name}` : ''}
          </p>
          <div className="flex gap-3 mt-1">
            {task.status !== 'Completed' && (
              <button type="button" onClick={() => onToggleStatus(task)} className="text-xs text-blue-600 font-semibold hover:underline">
                Mark Completed
              </button>
            )}
            <button type="button" onClick={() => setEditing(true)} className="text-xs text-gray-700 font-semibold hover:underline">
              Edit
            </button>
            <button type="button" onClick={() => onDelete(task._id)} className="text-xs text-red-600 font-semibold hover:underline">
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default TaskCard
