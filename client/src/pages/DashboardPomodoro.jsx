import Pomodoro from '../components/Pomodoro';

export default function DashboardPomodoro() {
  return (
    <>
      <p className="text-red-400 text-xs uppercase tracking-[0.3em] mb-2">Hazlo</p>
      <h1 className="text-2xl font-semibold tracking-tight text-white mb-6">Pomodoro</h1>
      <Pomodoro />
    </>
  );
}
