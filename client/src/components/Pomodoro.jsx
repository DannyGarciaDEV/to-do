import { useState, useEffect, useRef } from 'react';

const WORK_SEC = 25 * 60;
const BREAK_SEC = 5 * 60;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m + ':' + String(s).padStart(2, '0');
}

export default function Pomodoro() {
  const [phase, setPhase] = useState('work');
  const [secondsLeft, setSecondsLeft] = useState(WORK_SEC);
  const [running, setRunning] = useState(false);
  const [rounds, setRounds] = useState(0);
  const intervalRef = useRef(null);

  const total = phase === 'work' ? WORK_SEC : BREAK_SEC;

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (phase === 'work') {
            setRounds((r) => r + 1);
            setPhase('break');
            return BREAK_SEC;
          }
          setPhase('work');
          return WORK_SEC;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running, phase]);

  const start = () => setRunning(true);
  const pause = () => setRunning(false);
  const reset = () => {
    setRunning(false);
    setPhase('work');
    setSecondsLeft(WORK_SEC);
  };

  const pct = total ? Math.round((100 * secondsLeft) / total) : 0;

  return (
    <div className="bg-[#0d0d0f] border border-[#1e1e24] p-6 max-w-sm mx-auto">
      <div className="text-center">
        <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">
          {phase === 'work' ? 'Focus' : 'Break'} · Round {rounds + 1}
        </p>
        <p className="text-4xl font-mono text-white mb-4">{formatTime(secondsLeft)}</p>
        <div className="h-2 bg-[#0a0a0b] border border-[#1e1e24] overflow-hidden mb-6">
          <div
            className="h-full bg-red-500/80 transition-all duration-1000"
            style={{ width: pct + '%' }}
          />
        </div>
        <div className="flex gap-2 justify-center">
          {!running ? (
            <button type="button" onClick={start} className="border border-red-500/50 text-red-400 hover:bg-red-500/10 font-medium px-6 py-2 text-sm uppercase tracking-wider transition">
              Start
            </button>
          ) : (
            <button type="button" onClick={pause} className="border border-red-500/50 text-red-400 hover:bg-red-500/10 font-medium px-6 py-2 text-sm uppercase tracking-wider transition">
              Pause
            </button>
          )}
          <button type="button" onClick={reset} className="border border-[#1e1e24] text-slate-400 hover:bg-white/5 px-6 py-2 text-sm uppercase tracking-wider transition">
            Reset
          </button>
        </div>
        <p className="text-slate-500 text-xs mt-4 uppercase tracking-wider">25 min focus · 5 min break</p>
      </div>
    </div>
  );
}
