import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import AboutPage from './pages/AboutPage'
import DonationsPage from './pages/DonationsPage'
import SettingsPage from './pages/SettingsPage'
import LoginPage from './pages/LoginPage'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-6 max-w-6xl">
          <Routes>
            <Route path="/" element={<Navigate to="/donations" replace />} />
            <Route path="/dashboard" element={<DashBoard />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/donations" element={<DonationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/donations" replace />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default App
