import React from 'react'
import Topbar from './components/Topbar.jsx'
import Dashboard from './components/Dashboard.jsx'

export default function App() {
  return (
    <div className="bg-light min-vh-100">
      <Topbar />
      <main className="container my-4">
        <Dashboard />
      </main>
      <footer className="text-center text-muted py-4">
        <small>© 2025 Portal Empresa — Demo de Dashboard</small>
      </footer>
    </div>
  )
}