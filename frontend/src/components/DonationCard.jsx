import React from 'react'

const DonationCard = ({ Title, DonationId, Category }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
      <h4 className="font-bold text-sm text-gray-900">{Title}</h4>
      <p className="text-xs text-gray-500 mt-1">Listing ID: {DonationId}</p>
      <span className="inline-block mt-2 text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-semibold">
        {Category}
      </span>
    </div>
  )
}

export default DonationCard
