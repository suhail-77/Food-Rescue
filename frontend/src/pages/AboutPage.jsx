import React from 'react'

const AboutPage = () => {
  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900">About</h1>
      <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm text-sm text-gray-600 space-y-2">
        <p>
          Hyperlocal Food Rescue connects local food donors with verified NGOs and volunteers
          to reduce food waste and coordinate fast pickups.
        </p>
        <p>
          Donors can publish surplus food, NGOs can reserve available listings, and volunteers
          can track collection and delivery status.
        </p>
      </div>
    </div>
  )
}

export default AboutPage
