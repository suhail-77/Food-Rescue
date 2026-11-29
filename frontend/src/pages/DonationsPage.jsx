import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import DonationForm from '../components/DonationForm'
import DonationCard from '../components/DonationCard'

const DonationsPage = () => {
  const [donations, setDonations] = useState([
    { id: 1, listingId: 'DON-101', foodItem: 'SURPLUS BAKERY LOAVES', category: 'Bakery & Bread' },
    { id: 2, listingId: 'DON-102', foodItem: 'COOKED RICE & CURRY', category: 'Cooked Meals' },
    { id: 3, listingId: 'DON-103', foodItem: 'FRESH PRODUCE BOX', category: 'Fresh Produce' },
  ])

  useEffect(() => {
    api.get('/api/donations').then((res) => {
      if (Array.isArray(res.data)) setDonations(res.data)
    }).catch(() => {})
  }, [])

  const handleAdd = async (item) => {
    try {
      const res = await api.post('/api/donations', item)
      setDonations((prev) => [res.data, ...prev])
    } catch {
      setDonations((prev) => [{ id: Date.now(), listingId: `DON-${101 + prev.length}`, ...item }, ...prev])
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Food Rescue Portal</h1>
          <p className="text-xs text-gray-600">Add new donations and manage food rescue records</p>
        </div>
        <span className="bg-gray-200 border border-gray-400 text-xs font-bold px-2 py-1">
          Total Donations: {donations.length}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
        <div className="lg:col-span-1">
          <DonationForm onAdd={handleAdd} />
        </div>
        <div className="lg:col-span-2">
          <h3 className="font-bold text-sm mb-2">Active Donations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {donations.map((d) => (
              <DonationCard
                key={d.id || d.listingId}
                Title={d.foodItem}
                DonationId={d.listingId}
                Category={d.category}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DonationsPage
