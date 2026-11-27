import React from 'react'

const DonationDetails = ({ foodItem, donorEmail, quantityKg, category }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <h4 className="font-bold text-sm text-gray-900">{foodItem}</h4>
      <p className="text-xs text-gray-500 mt-1">
        Qty: {quantityKg} kg • {donorEmail}
      </p>
      <span className="inline-block mt-2 text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-semibold">
        {category}
      </span>
    </div>
  )
}

export default DonationDetails
