import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { ROLE_HOME_ROUTES } from '../../data/permissions.js';

export default function ProtectedRoute({ allowedRoles, children }) {
  const { currentUser, isAuthenticated } = useAuth();

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/portal/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    const fallback = ROLE_HOME_ROUTES[currentUser.role] || '/portal/login';
    return <Navigate to={fallback} replace />;
  }

  return children;
}
