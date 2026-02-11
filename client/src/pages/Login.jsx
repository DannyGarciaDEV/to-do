import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { token, setToken } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state && location.state.from && location.state.from.pathname ? location.state.from.pathname : '/dashboard';

  useEffect(() => {
    if (token) navigate('/dashboard', { replace: true });
  }, [token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await axios.post('/api/auth/login', { email, password });
      setToken(data.token, data.user);
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.response && err.response.data && err.response.data.message;
      setError(msg || 'Login failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center p-4">
      <div className="bg-[#0d0d0f] border border-[#1e1e24] w-full max-w-md p-8">
        <p className="text-red-400 text-xs uppercase tracking-[0.3em] mb-2">Hazlo</p>
        <h1 className="text-2xl font-semibold tracking-tight text-white mb-6">Log in</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            className="w-full bg-[#0a0a0b] text-white border border-[#1e1e24] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 placeholder-slate-500"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
            className="w-full bg-[#0a0a0b] text-white border border-[#1e1e24] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 placeholder-slate-500"
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full border border-red-500/50 text-red-400 hover:bg-red-500/10 font-medium px-6 py-2.5 text-sm uppercase tracking-wider transition disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>
        <p className="mt-6 text-slate-500 text-sm space-x-3">
          <Link to="/" className="text-slate-500 hover:text-red-400 transition">← Home</Link>
          <span>·</span>
          No account? <Link to="/register" className="text-red-400 hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}
