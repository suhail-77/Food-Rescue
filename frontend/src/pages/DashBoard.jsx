import React from 'react'
import DonationCard from '../components/DonationCard'

const DashBoard = () => (
  <div className="space-y-4">
    <h1 className="text-xl font-bold">Dashboard</h1>
    <div className="grid grid-cols-3 gap-3">
      <div className="border border-gray-400 p-3">
        <p className="text-xs">Total Donations</p>
        <p className="text-xl font-bold">128</p>
      </div>
      <div className="border border-gray-400 p-3">
        <p className="text-xs">Verified NGOs</p>
        <p className="text-xl font-bold">18</p>
      </div>
      <div className="border border-gray-400 p-3">
        <p className="text-xs">Pickup Rate</p>
        <p className="text-xl font-bold">96%</p>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <DonationCard Title="SURPLUS BAKERY LOAVES" DonationId="DON-101" Category="Bakery & Bread" />
      <DonationCard Title="COOKED RICE & CURRY" DonationId="DON-102" Category="Cooked Meals" />
      <DonationCard Title="FRESH PRODUCE BOX" DonationId="DON-103" Category="Fresh Produce" />
    </div>
  </div>
)

export default DashBoard
