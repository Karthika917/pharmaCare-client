import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth()

  if (loading) return <div>Loading...</div>

  //  Not logged in
  if (!user) return <Navigate to="/login" />


  //  Wrong role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />
  }

  //  Allowed
  return children
}

export default PrivateRoute