import React from 'react'

const DonationCard = ({ Title, DonationId, Category }) => (
  <div className="py-2">
    <h4 className="font-bold text-sm">{Title}</h4>
    <p className="text-xs text-gray-600">Listing ID: {DonationId}</p>
    <span className="inline-block mt-1 text-xs text-gray-700 font-semibold">
      {Category}
    </span>
  </div>
)

export default DonationCard
