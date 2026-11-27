import React from 'react'

const LoginPage = () => {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-lg p-5 shadow-sm space-y-3">
      <h1 className="text-xl font-bold text-gray-900">Login</h1>
      <input
        type="email"
        placeholder="Enter your email"
        className="border border-gray-300 p-2 rounded w-full text-sm"
      />
      <input
        type="password"
        placeholder="Enter password"
        className="border border-gray-300 p-2 rounded w-full text-sm"
      />
      <button
        type="button"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded w-full text-sm"
      >
        Login
      </button>
    </div>
  )
}

export default LoginPage
