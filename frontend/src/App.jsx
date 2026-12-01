import React from 'react'
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import DashBoard from './pages/DashBoard'
import AboutPage from './pages/AboutPage'
import DonationsPage from './pages/DonationsPage'
import UsersPage from './pages/UsersPage'
import TasksPage from './pages/TasksPage'
import SettingsPage from './pages/SettingsPage'
import LoginPage from './pages/LoginPage'
import CrashPage from './pages/CrashPage'

const App = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4">
          <ErrorBoundary key={pathname} onReset={() => navigate('/dashboard')}>
            <Routes>
              <Route path="/" element={<Navigate to="/donations" replace />} />
              <Route path="/dashboard" element={<DashBoard />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/donations" element={<DonationsPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/tasks" element={<TasksPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/crash" element={<CrashPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="*" element={<Navigate to="/donations" replace />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default App
