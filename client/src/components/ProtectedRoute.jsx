import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();
  const location = useLocation();
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center">
        <p className="text-red-400 text-sm uppercase tracking-wider">Loading...</p>
      </div>
    );
  }
  if (!token) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}
