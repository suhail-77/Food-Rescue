import React, { useState } from 'react'
import DonationForm from '../components/DonationForm'
import DonationCard from '../components/DonationCard'
import DonationDetails from '../components/DonationDetails'

const DonationsPage = () => {
  const [donations, setDonations] = useState([])

  const handleAdd = (item) => {
    setDonations((prev) => [item, ...prev])
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Food Rescue Portal</h1>
          <p className="text-xs text-gray-500 mt-1">
            Add new donations and manage food rescue records
          </p>
        </div>
        <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
          Total Donations: {donations.length + 3}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-1">
          <DonationForm onAdd={handleAdd} />
        </div>
        <div className="lg:col-span-2">
          <h3 className="font-bold text-sm text-gray-900 mb-3">Active Donations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DonationCard Title="SURPLUS BAKERY LOAVES" DonationId="DON-101" Category="Bakery & Bread" />
            <DonationCard Title="COOKED RICE & CURRY" DonationId="DON-102" Category="Cooked Meals" />
            <DonationCard Title="FRESH PRODUCE BOX" DonationId="DON-103" Category="Fresh Produce" />
            {donations.map((d, i) => (
              <DonationDetails
                key={i}
                foodItem={d.foodItem}
                donorEmail={d.donorEmail}
                quantityKg={d.quantityKg}
                category={d.category}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DonationsPage
