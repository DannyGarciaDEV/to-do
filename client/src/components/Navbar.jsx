import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, setToken } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    setToken(null);
    navigate('/');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="relative bg-[#0a0a0b] border-b border-[#1a1a1f]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 -ml-2 rounded text-slate-500 hover:text-red-400 hover:bg-white/5 transition-colors"
              aria-label="Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={closeMenu} aria-hidden="true" />
                <div className="absolute left-0 top-full mt-2 w-52 py-1.5 bg-[#0d0d0f] border border-[#1e1e24] shadow-2xl shadow-black/50 z-20">
                  <div className="px-3 py-1.5 text-[10px] uppercase tracking-widest text-slate-500 border-b border-[#1e1e24] mb-1">
                    Menu
                  </div>
                  <Link
                    to="/dashboard"
                    onClick={closeMenu}
                    className="block px-4 py-2.5 text-sm text-slate-300 hover:text-red-400 hover:bg-red-500/5 transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/dashboard/pomodoro"
                    onClick={closeMenu}
                    className="block px-4 py-2.5 text-sm text-slate-300 hover:text-red-400 hover:bg-red-500/5 transition-colors"
                  >
                    Pomodoro
                  </Link>
                  <Link
                    to="/dashboard/stats"
                    onClick={closeMenu}
                    className="block px-4 py-2.5 text-sm text-slate-300 hover:text-red-400 hover:bg-red-500/5 transition-colors"
                  >
                    Stats
                  </Link>
                  <div className="my-1 border-t border-[#1e1e24]" />
                  <button
                    type="button"
                    onClick={() => { closeMenu(); handleLogout(); }}
                    className="block w-full text-left px-4 py-2.5 text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/5 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
          <Link
            to="/dashboard"
            className="text-[1.05rem] font-semibold tracking-tight text-white hover:text-red-400 transition-colors"
          >
            <span className="text-red-400 font-medium">Hazlo</span>
          </Link>
        </div>
        <div className="flex items-center gap-3">
          {user && (
            <>
              <span className="text-slate-500 text-xs hidden sm:inline font-mono max-w-[140px] truncate">
                {user.email}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="text-xs uppercase tracking-wider text-slate-500 hover:text-red-400 transition-colors px-2 py-1.5"
              >
                Out
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
