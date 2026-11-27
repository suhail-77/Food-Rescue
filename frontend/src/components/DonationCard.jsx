import React from 'react';

const DonationCard = ({ Title, DonationId, Category }) => {
  return (
    <div className="border border-gray-200 p-4 rounded-xl bg-white shadow-sm hover:shadow transition">
      <h4 className="font-bold text-gray-900 text-base">{Title}</h4>
      <p className="text-gray-500 text-xs mt-1">
        Listing ID: <span className="font-semibold text-gray-700">{DonationId}</span>
      </p>
      <span className="inline-block mt-3 text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full font-semibold">
        {Category}
      </span>
    </div>
  );
};

export default DonationCard;
