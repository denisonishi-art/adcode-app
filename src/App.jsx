import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './lib/AuthContext'
import Layout from './components/layout/Layout'
import DiagnosticoPage from './modules/diagnostico/DiagnosticoPage'
import DashboardPage from './modules/dashboard/DashboardPage'
import SetupPage from './modules/setup/SetupPage'
import AdminPage from './modules/admin/AdminPage'
import LoginPage from './modules/auth/LoginPage'
import './App.css'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="flex items-center justify-center h-screen text-gray-400">Carregando...</div>
  if (!user) return <Navigate to="/login" replace />
  return children
}

function AppRoutes() {
  return (
    <Routes>
      {/* Público */}
      <Route path="/" element={<DiagnosticoPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Cliente logado */}
      <Route path="/app" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route index element={<DashboardPage />} />
        <Route path="setup" element={<SetupPage />} />
        <Route path="admin" element={<AdminPage />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
