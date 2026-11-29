import React from 'react'

const DonationCard = ({ Title, DonationId, Category }) => (
  <div className="border border-gray-400 p-3 bg-white">
    <h4 className="font-bold text-sm">{Title}</h4>
    <p className="text-xs text-gray-600">Listing ID: {DonationId}</p>
    <span className="inline-block mt-1 text-xs bg-gray-200 px-2 py-0.5">
      {Category}
    </span>
  </div>
)

export default DonationCard
