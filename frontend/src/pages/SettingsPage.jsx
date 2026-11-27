import React from 'react'

const SettingsPage = () => {
  return (
    <div className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-3 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" defaultChecked />
          <span>Uppercase food item names</span>
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" defaultChecked />
          <span>Lock duplicate NGO claims</span>
        </label>
      </div>
    </div>
  )
}

export default SettingsPage
