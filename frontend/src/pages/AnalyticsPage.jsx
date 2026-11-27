import React from 'react';

export const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics & Reports</h1>
        <p className="text-gray-500 text-sm">
          Food rescue volume, NGO fulfillment rates, and waste reduction breakdowns.
        </p>
      </div>
      <div className="p-8 bg-white border border-dashed border-gray-300 rounded-xl text-center text-gray-500 text-sm">
        Donation volume charts and regional rescue analytics are aggregated here.
      </div>
    </div>
  );
};

export default AnalyticsPage;
