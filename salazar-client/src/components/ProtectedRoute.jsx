import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../lib/auth';

export default function ProtectedRoute({ allowedRoles = [], children }) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return <Navigate to="/auth/signin" replace />;
  }

  if (allowedRoles.length && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
