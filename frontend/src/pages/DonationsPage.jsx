import React, { useState } from 'react';
import DonationForm from '../components/DonationForm';
import DonationCard from '../components/DonationCard';
import DonationDetails from '../components/DonationDetails';

export const DonationsPage = () => {
  const [donations, setDonations] = useState([]);

  const handleAddDonation = (newDonation) => {
    setDonations((prev) => [newDonation, ...prev]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Food Donation Directory</h1>
          <p className="text-gray-500 text-sm">
            Publish surplus food with Zod validation and track active listings.
          </p>
        </div>
        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1.5 rounded-full">
          Total: {donations.length + 3}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-1">
          <DonationForm onAdd={handleAddDonation} />
        </div>
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-gray-800 text-base">Active Food Listings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DonationCard Title="SURPLUS BAKERY LOAVES" DonationId="DON-101" Category="Bakery & Bread" />
            <DonationCard Title="COOKED RICE & CURRY" DonationId="DON-102" Category="Cooked Meals" />
            <DonationCard Title="FRESH PRODUCE BOX" DonationId="DON-103" Category="Fresh Produce" />
            {donations.map((donation, index) => (
              <DonationDetails
                key={index}
                foodItem={donation.foodItem}
                donorEmail={donation.donorEmail}
                quantityKg={donation.quantityKg}
                category={donation.category}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationsPage;
