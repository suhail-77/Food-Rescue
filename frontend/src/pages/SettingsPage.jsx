import React from 'react'

const SettingsPage = () => (
  <div className="space-y-3 max-w-md text-sm">
    <h1 className="text-xl font-bold text-gray-900">Settings</h1>
    <label className="flex items-center gap-2">
      <input type="checkbox" defaultChecked />
      <span>Uppercase food item names</span>
    </label>
    <label className="flex items-center gap-2">
      <input type="checkbox" defaultChecked />
      <span>Lock duplicate NGO claims</span>
    </label>
  </div>
)

export default SettingsPage
