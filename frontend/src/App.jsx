import React from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import RescueAI from './components/RescueAI'
import DashBoard from './pages/DashBoard'
import DonationsPage from './pages/DonationsPage'
import UsersPage from './pages/UsersPage'
import TasksPage from './pages/TasksPage'
import AboutPage from './pages/AboutPage'
import SettingsPage from './pages/SettingsPage'
import LoginPage from './pages/LoginPage'

const AppContent = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  if (pathname === '/login') {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />
      <div className="flex flex-col md:flex-row flex-1">
        <Sidebar />
        <main className="flex-1 p-5 max-w-6xl w-full mx-auto">
          <ErrorBoundary key={pathname} onReset={() => navigate('/dashboard')}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/dashboard" element={<ProtectedRoute><DashBoard /></ProtectedRoute>} />
              <Route path="/donations" element={<ProtectedRoute><DonationsPage /></ProtectedRoute>} />
              <Route path="/users" element={<ProtectedRoute><UsersPage /></ProtectedRoute>} />
              <Route path="/tasks" element={<ProtectedRoute><TasksPage /></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>
      <Footer />
      <RescueAI />
    </div>
  )
}

const App = () => (
  <AuthProvider>
    <AppContent />
  </AuthProvider>
)

export default App
