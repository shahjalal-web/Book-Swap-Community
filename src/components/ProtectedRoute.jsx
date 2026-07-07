import { Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export function ProtectedRoute({ children }) {
  const { currentUser, authReady } = useApp()
  const location = useLocation()

  if (!authReady) return null
  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}
