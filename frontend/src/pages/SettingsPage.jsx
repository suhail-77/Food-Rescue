import React from 'react';

export const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Portal Settings</h1>
        <p className="text-gray-500 text-sm">
          Configure validation rules, reservation locks, and notification settings.
        </p>
      </div>
      <div className="bg-white p-6 border border-gray-200 rounded-xl shadow-sm space-y-4 max-w-lg">
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-600" />
          <span className="text-sm font-medium text-gray-700">
            Enforce uppercase transformations on food item entries
          </span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-600" />
          <span className="text-sm font-medium text-gray-700">
            Prevent duplicate NGO claims on reserved donations
          </span>
        </label>
      </div>
    </div>
  );
};

export default SettingsPage;
