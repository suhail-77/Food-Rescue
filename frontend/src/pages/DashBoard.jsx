import React from 'react';
import DonationCard from '../components/DonationCard';

export const DashBoard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">System Dashboard</h1>
        <p className="text-gray-500 text-sm">Quick metrics and nearby food rescue overview.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
          <p className="text-xs font-semibold text-gray-500">Total Donations</p>
          <p className="text-3xl font-bold text-blue-600 mt-1">128</p>
        </div>
        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
          <p className="text-xs font-semibold text-gray-500">Verified NGOs</p>
          <p className="text-3xl font-bold text-sky-600 mt-1">18</p>
        </div>
        <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
          <p className="text-xs font-semibold text-gray-500">Pickup Success Rate</p>
          <p className="text-3xl font-bold text-indigo-600 mt-1">96%</p>
        </div>
      </div>
      <div>
        <h3 className="font-bold text-gray-800 text-lg mb-3">Nearby Available Donations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <DonationCard Title="SURPLUS BAKERY LOAVES" DonationId="DON-101" Category="Bakery & Bread" />
          <DonationCard Title="COOKED RICE & CURRY" DonationId="DON-102" Category="Cooked Meals" />
          <DonationCard Title="FRESH PRODUCE BOX" DonationId="DON-103" Category="Fresh Produce" />
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
