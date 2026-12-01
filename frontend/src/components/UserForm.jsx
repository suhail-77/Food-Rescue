import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import userSchema from '../lib/userSchema'

const UserForm = ({ onAdd }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: { name: '', email: '', role: 'Member' },
  })

  const submit = async (data) => {
    if (onAdd) await onAdd(data)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-2 w-full max-w-sm">
      <h3 className="font-bold text-base">Add User</h3>
      <input {...register('name')} placeholder="Enter the name" className="border-b border-gray-400 py-1.5 text-sm outline-none" />
      {errors.name && <p className="text-red-600 text-xs">{errors.name.message}</p>}

      <input type="email" {...register('email')} placeholder="Enter the email" className="border-b border-gray-400 py-1.5 text-sm outline-none" />
      {errors.email && <p className="text-red-600 text-xs">{errors.email.message}</p>}

      <select {...register('role')} className="border-b border-gray-400 py-1.5 text-sm bg-white outline-none">
        <option value="Member">Member</option>
        <option value="Admin">Admin</option>
        <option value="Manager">Manager</option>
      </select>
      {errors.role && <p className="text-red-600 text-xs">{errors.role.message}</p>}

      <button type="submit" className="bg-blue-600 text-white py-1.5 px-4 text-sm font-bold self-start mt-1">
        Add User
      </button>
    </form>
  )
}

export default UserForm
