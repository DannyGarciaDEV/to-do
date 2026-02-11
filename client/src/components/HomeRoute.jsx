import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Landing from '../pages/Landing';

export default function HomeRoute() {
  const { token, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center">
        <p className="text-red-400 text-sm uppercase tracking-wider">Loading...</p>
      </div>
    );
  }
  if (token) return <Navigate to="/dashboard" replace />;
  return <Landing />;
}
