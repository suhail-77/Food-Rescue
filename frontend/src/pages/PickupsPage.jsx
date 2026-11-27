import React from 'react';

export const PickupsPage = () => {
  const pickups = [
    { title: "Hope Kitchen NGO", code: "PKP-101", volunteer: "Arjun K.", status: "In Transit" },
    { title: "City Shelter Trust", code: "PKP-202", volunteer: "Meera R.", status: "Assigned" },
    { title: "Community Care Hub", code: "PKP-303", volunteer: "Karthik S.", status: "Delivered" },
    { title: "Neighborhood Food Bank", code: "PKP-404", volunteer: "Priya M.", status: "Pending Approval" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pickup & Delivery Coordination</h1>
        <p className="text-gray-500 text-sm">
          Assign volunteers to approved donations and track collection status.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pickups.map((pickup, idx) => (
          <div key={idx} className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
            <div className="flex justify-between items-start">
              <h3 className="font-bold text-gray-900">{pickup.title}</h3>
              <span className="text-xs font-semibold bg-gray-100 text-gray-700 px-2 py-0.5 rounded">
                {pickup.code}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Volunteer: {pickup.volunteer} • Status: {pickup.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PickupsPage;
