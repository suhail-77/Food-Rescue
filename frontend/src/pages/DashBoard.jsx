import React from 'react'
import DonationCard from '../components/DonationCard'

const DashBoard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-xs text-gray-500 mt-1">Overview of nearby food donations and rescue activity</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 font-semibold">Total Donations</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">128</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 font-semibold">Verified NGOs</p>
          <p className="text-2xl font-bold text-sky-600 mt-1">18</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
          <p className="text-xs text-gray-500 font-semibold">Pickup Rate</p>
          <p className="text-2xl font-bold text-indigo-600 mt-1">96%</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DonationCard Title="SURPLUS BAKERY LOAVES" DonationId="DON-101" Category="Bakery & Bread" />
        <DonationCard Title="COOKED RICE & CURRY" DonationId="DON-102" Category="Cooked Meals" />
        <DonationCard Title="FRESH PRODUCE BOX" DonationId="DON-103" Category="Fresh Produce" />
      </div>
    </div>
  )
}

export default DashBoard
