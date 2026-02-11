import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import PomodoroWidget from '../components/PomodoroWidget';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <Navbar />
      <PomodoroWidget />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
