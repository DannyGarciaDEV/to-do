import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] flex flex-col items-center justify-center p-6">
      <div className="max-w-lg w-full text-center space-y-8">
        <p className="text-red-400 text-sm uppercase tracking-[0.3em]">Task flow</p>
        <h1 className="text-4xl font-semibold tracking-tight text-white">
          <span className="text-red-400">Hazlo</span>
        </h1>
        <p className="text-slate-500 text-base max-w-sm mx-auto">
          Tasks, due dates, notes. Sign in or create an account.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/login"
            className="inline-block border border-red-500/50 text-red-400 hover:bg-red-500/10 font-medium px-6 py-2.5 text-sm uppercase tracking-wider transition"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="inline-block bg-red-500/15 text-red-400 hover:bg-red-500/25 border border-red-500/30 font-medium px-6 py-2.5 text-sm uppercase tracking-wider transition"
          >
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
