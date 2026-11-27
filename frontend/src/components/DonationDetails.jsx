import React from "react";

const DonationDetails = ({ foodItem, donorEmail, quantityKg, category }) => {
  return (
    <div className="border border-sky-200 bg-sky-50/40 p-4 rounded-xl shadow-sm hover:shadow transition">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-gray-900 text-base">{foodItem}</h4>
        <span className="text-xs bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-semibold">
          New
        </span>
      </div>
      <p className="text-gray-600 text-xs mt-1">{donorEmail}</p>
      <p className="text-gray-500 text-xs mt-0.5">Quantity: {quantityKg} kg</p>
      <span className="inline-block mt-3 text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full font-semibold">
        {category}
      </span>
    </div>
  );
};

export default DonationDetails;
