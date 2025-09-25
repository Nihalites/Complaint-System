import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'
import { motion, AnimatePresence } from 'framer-motion'

function useAuth() {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem('user')
    return u ? JSON.parse(u) : null
  })
  const isAdmin = user?.role === 'admin'

  const login = (jwt, userObj) => {
    localStorage.setItem('token', jwt)
    localStorage.setItem('user', JSON.stringify(userObj))
    setToken(jwt)
    setUser(userObj)
  }
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken('')
    setUser(null)
  }
  return { token, user, isAdmin, login, logout }
}

function Nav({ auth }) {
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-10 backdrop-blur bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-brand-600">Complaint System</Link>
        <nav className="flex items-center gap-3">
          {!auth.user && <Link className="btn-outline rounded-full px-3 py-1" to="/login">Login</Link>}
          {!auth.user && <Link className="btn-primary rounded-full px-3 py-1" to="/register">Register</Link>}
          {auth.user && <Link className="btn-outline rounded-full px-3 py-1" to="/user">My Complaints</Link>}
          {auth.isAdmin && <Link className="btn-primary rounded-full px-3 py-1" to="/admin">Admin</Link>}
          {auth.user && (
            <button className="btn-outline rounded-full px-3 py-1" onClick={() => { auth.logout(); navigate('/') }}>Logout</button>
          )}
        </nav>
      </div>
    </header>
  )
}

function ProtectedRoute({ authed, children }) {
  if (!authed) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const auth = useAuth()
  const apiBase = useMemo(() => import.meta.env.VITE_API_BASE || 'http://localhost:5000/api', [])

  return (
    <div className="min-h-screen">
      <Nav auth={auth} />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <Routes>
              <Route path="/" element={<div className="card text-center">Welcome to Complaint System</div>} />
              <Route path="/login" element={<div className="card max-w-lg mx-auto"><Login auth={auth} apiBase={apiBase} /></div>} />
              <Route path="/register" element={<div className="card max-w-lg mx-auto"><Register auth={auth} apiBase={apiBase} /></div>} />
              <Route
                path="/user"
                element={
                  <ProtectedRoute authed={!!auth.user}>
                    <div className="card"><UserDashboard auth={auth} apiBase={apiBase} /></div>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <ProtectedRoute authed={auth.isAdmin}>
                    <div className="card"><AdminDashboard auth={auth} apiBase={apiBase} /></div>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}


