import React from 'react'
import { PLATFORM_IMAGES } from '../config/foodImages'

const AboutPage = () => {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <img
          src={PLATFORM_IMAGES.communityKitchen.src}
          alt={PLATFORM_IMAGES.communityKitchen.alt}
          className="w-full h-56 object-cover"
        />
        <div className="p-6 space-y-2">
          <h1 className="text-2xl font-bold text-gray-800">About Hyperlocal Food Rescue</h1>
          <p className="text-sm text-gray-600 leading-relaxed">
            Hyperlocal Food Rescue connects local food donors with nearby NGOs and volunteers so surplus edible food reaches community kitchens instead of going to waste.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-1">
          <h2 className="font-semibold text-gray-800 text-sm">1. Donors List Surplus</h2>
          <p className="text-xs text-gray-600">
            Local kitchens, bakeries, and markets post available food items with quantity and pickup address.
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-1">
          <h2 className="font-semibold text-gray-800 text-sm">2. NGOs Reserve</h2>
          <p className="text-xs text-gray-600">
            Verified NGOs reserve available listings safely with atomic claim-lock protection.
          </p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-1">
          <h2 className="font-semibold text-gray-800 text-sm">3. Volunteers Deliver</h2>
          <p className="text-xs text-gray-600">
            Volunteers pick up food crates and mark rescue tasks completed upon delivery.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
