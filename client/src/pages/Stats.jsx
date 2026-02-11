import { useState, useEffect } from 'react';
import api from '../api/axios';

function formatDuration(ms) {
  if (ms == null || ms < 0) return '—';
  const min = Math.floor(ms / 60000);
  const h = Math.floor(min / 60);
  const d = Math.floor(h / 24);
  if (d > 0) return d + ' day' + (d !== 1 ? 's' : '');
  if (h > 0) return h + 'h ' + (min % 60) + 'm';
  if (min > 0) return min + ' min';
  return '< 1 min';
}

export default function Stats() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/todos').then(({ data }) => setTodos(data)).finally(() => setLoading(false));
  }, []);

  const completed = todos.filter((t) => t.completed && t.completedAt);
  const withDuration = completed
    .map((t) => ({
      ...t,
      durationMs: new Date(t.completedAt).getTime() - new Date(t.createdAt).getTime(),
    }))
    .filter((t) => t.durationMs >= 0)
    .sort((a, b) => a.durationMs - b.durationMs);

  const avgMs = withDuration.length
    ? withDuration.reduce((s, t) => s + t.durationMs, 0) / withDuration.length
    : null;

  if (loading) {
    return <p className="text-slate-500 text-sm uppercase tracking-wider py-8">Loading...</p>;
  }

  return (
    <div className="bg-[#0d0d0f] border border-[#1e1e24] p-6">
      <h2 className="text-xl font-semibold tracking-tight text-white mb-4">Completion stats</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div className="bg-[#0a0a0b] border border-[#1e1e24] p-4">
          <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Completed</p>
          <p className="text-2xl font-semibold text-white">{completed.length}</p>
        </div>
        <div className="bg-[#0a0a0b] border border-[#1e1e24] p-4">
          <p className="text-slate-500 text-xs uppercase tracking-wider mb-1">Avg. time to finish</p>
          <p className="text-2xl font-semibold text-red-400">
            {avgMs != null ? formatDuration(avgMs) : '—'}
          </p>
        </div>
      </div>
      <h3 className="text-slate-500 text-xs uppercase tracking-wider mb-2">Fastest completions</h3>
      <ul className="space-y-2">
        {withDuration.slice(0, 10).map((t) => (
          <li key={t._id} className="flex justify-between text-sm border-b border-[#1e1e24] pb-2 last:border-0">
            <span className="text-slate-300 truncate flex-1 mr-2">{t.title}</span>
            <span className="text-red-400 shrink-0">{formatDuration(t.durationMs)}</span>
          </li>
        ))}
        {withDuration.length === 0 && (
          <li className="text-slate-500 text-sm">Complete a todo to see stats.</li>
        )}
      </ul>
    </div>
  );
}
