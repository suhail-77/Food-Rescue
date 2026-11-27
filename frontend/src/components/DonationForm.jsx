import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import donationSchema from '../lib/donationSchema'

const DonationForm = ({ onAdd }) => {
  const [msg, setMsg] = useState('')
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(donationSchema),
    defaultValues: {
      foodItem: '',
      quantityKg: '',
      donorEmail: '',
      category: 'Cooked Meals',
    },
  })

  const onSubmit = (data) => {
    onAdd(data)
    setMsg(`Added "${data.foodItem}"!`)
    reset()
    setTimeout(() => setMsg(''), 3000)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm flex flex-col gap-3"
    >
      <h3 className="font-bold text-base text-gray-900">Add Donation</h3>

      {msg && (
        <p className="text-xs bg-green-50 text-green-700 border border-green-200 p-2 rounded">
          {msg}
        </p>
      )}

      <div>
        <input
          {...register('foodItem')}
          placeholder="Enter food item"
          className="border border-gray-300 p-2 rounded w-full text-sm"
        />
        {errors.foodItem && (
          <p className="text-red-500 text-xs mt-1">{errors.foodItem.message}</p>
        )}
      </div>

      <div>
        <input
          type="number"
          {...register('quantityKg')}
          placeholder="Enter quantity (kg)"
          className="border border-gray-300 p-2 rounded w-full text-sm"
        />
        {errors.quantityKg && (
          <p className="text-red-500 text-xs mt-1">{errors.quantityKg.message}</p>
        )}
      </div>

      <div>
        <input
          type="email"
          {...register('donorEmail')}
          placeholder="Enter donor email"
          className="border border-gray-300 p-2 rounded w-full text-sm"
        />
        {errors.donorEmail && (
          <p className="text-red-500 text-xs mt-1">{errors.donorEmail.message}</p>
        )}
      </div>

      <div>
        <select
          {...register('category')}
          className="border border-gray-300 p-2 rounded w-full text-sm bg-white"
        >
          <option value="Cooked Meals">Cooked Meals</option>
          <option value="Bakery & Bread">Bakery & Bread</option>
          <option value="Fresh Produce">Fresh Produce</option>
          <option value="Packaged Dry Goods">Packaged Dry Goods</option>
        </select>
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded text-sm"
      >
        Add donation
      </button>
    </form>
  )
}

export default DonationForm
