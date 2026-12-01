import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import donationSchema from '../lib/donationSchema'

const DonationForm = ({ onAdd }) => {
  const [msg, setMsg] = useState('')
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(donationSchema),
    defaultValues: { foodItem: '', quantityKg: '', donorEmail: '', category: 'Cooked Meals' },
  })

  const onSubmit = (data) => {
    onAdd(data)
    setMsg(`Added "${data.foodItem}"`)
    reset()
    setTimeout(() => setMsg(''), 3000)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
      <h3 className="font-bold text-base">Add Donation</h3>
      {msg && <p className="text-xs text-green-700 font-bold">{msg}</p>}

      <input {...register('foodItem')} placeholder="Enter food item" className="border-b border-gray-400 py-1.5 text-sm outline-none" />
      {errors.foodItem && <p className="text-red-600 text-xs">{errors.foodItem.message}</p>}

      <input type="number" {...register('quantityKg')} placeholder="Enter quantity (kg)" className="border-b border-gray-400 py-1.5 text-sm outline-none" />
      {errors.quantityKg && <p className="text-red-600 text-xs">{errors.quantityKg.message}</p>}

      <input type="email" {...register('donorEmail')} placeholder="Enter donor email" className="border-b border-gray-400 py-1.5 text-sm outline-none" />
      {errors.donorEmail && <p className="text-red-600 text-xs">{errors.donorEmail.message}</p>}

      <select {...register('category')} className="border-b border-gray-400 py-1.5 text-sm bg-white outline-none">
        <option value="Cooked Meals">Cooked Meals</option>
        <option value="Bakery & Bread">Bakery & Bread</option>
        <option value="Fresh Produce">Fresh Produce</option>
        <option value="Packaged Dry Goods">Packaged Dry Goods</option>
      </select>

      <button type="submit" className="bg-blue-600 text-white py-1.5 px-4 text-sm font-bold self-start mt-1">
        Add donation
      </button>
    </form>
  )
}

export default DonationForm
