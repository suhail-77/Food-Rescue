import React, { useState } from 'react'

const UserCard = ({ user, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [role, setRole] = useState(user.role)

  const save = async () => {
    if (onUpdate) await onUpdate(user._id, { name, email, role })
    setEditing(false)
  }

  return (
    <div className="py-2">
      {editing ? (
        <div className="flex flex-col gap-1">
          <input value={name} onChange={(e) => setName(e.target.value)} className="border-b border-gray-400 text-sm outline-none" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="border-b border-gray-400 text-xs outline-none" />
          <select value={role} onChange={(e) => setRole(e.target.value)} className="border-b border-gray-400 text-xs bg-white outline-none">
            <option value="Member">Member</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
          </select>
          <div className="flex gap-3 mt-1">
            <button type="button" onClick={save} className="text-xs text-blue-600 font-semibold hover:underline">Save</button>
            <button type="button" onClick={() => setEditing(false)} className="text-xs text-gray-600 hover:underline">Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <h4 className="font-bold text-sm">{user.name}</h4>
          <p className="text-xs text-gray-600">{user.email}</p>
          <span className="inline-block mt-1 text-xs text-gray-700 font-semibold">{user.role}</span>
          <div className="flex gap-3 mt-1">
            <button type="button" onClick={() => setEditing(true)} className="text-xs text-blue-600 font-semibold hover:underline">Edit</button>
            <button type="button" onClick={() => onDelete(user._id)} className="text-xs text-red-600 font-semibold hover:underline">Delete</button>
          </div>
        </>
      )}
    </div>
  )
}

export default UserCard
