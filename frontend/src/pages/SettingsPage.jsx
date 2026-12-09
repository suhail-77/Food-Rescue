import React from 'react'
import { useAuth } from '../context/AuthContext'

const SettingsPage = () => {
  const { user } = useAuth()

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-sm text-gray-500">Your signed-in account details.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-3 text-sm">
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-500">Name</span>
          <span className="font-medium text-gray-800">{user?.name || '—'}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-500">Email</span>
          <span className="font-medium text-gray-800">{user?.email || '—'}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-gray-100">
          <span className="text-gray-500">Role</span>
          <span className="font-medium text-emerald-700">{user?.role || '—'}</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-gray-500">Organization</span>
          <span className="font-medium text-gray-800">{user?.organizationName || 'Individual'}</span>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
