import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function GuestRoute({ children }) {
  const { isAuthenticated } = useAuth();

  // لو مسجّل دخول → رجعه للـ Products
  if (isAuthenticated) return <Navigate to="/products" replace />;

  return children;
}
