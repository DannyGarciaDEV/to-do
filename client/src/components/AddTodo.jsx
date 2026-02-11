import { useState } from 'react';
import api from '../api/axios';

export default function AddTodo({ onAdded }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [notes, setNotes] = useState('');
  const [showExtra, setShowExtra] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) { setError('Title cannot be empty.'); return; }
    setError('');
    setLoading(true);
    try {
      const payload = { title: trimmed, notes: (notes && notes.trim()) ? notes.trim() : '' };
      if (dueDate) payload.dueDate = new Date(dueDate).toISOString();
      await api.post('/todos', payload);
      setTitle('');
      setDueDate('');
      setNotes('');
      setShowExtra(false);
      if (onAdded) onAdded();
    } catch (err) {
      const msg = err.response && err.response.data && err.response.data.message;
      setError(msg || 'Failed to add todo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="flex gap-2 flex-wrap">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a todo..."
          className="flex-1 min-w-[200px] bg-[#0a0a0b] text-white border border-[#1e1e24] px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 placeholder-slate-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading}
          className="border border-red-500/50 text-red-400 hover:bg-red-500/10 font-medium px-4 py-2.5 text-sm uppercase tracking-wider transition disabled:opacity-60"
        >
          {loading ? 'Adding...' : 'Add'}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setShowExtra(!showExtra)}
          className="text-slate-500 hover:text-red-400 text-xs uppercase tracking-wider transition"
        >
          {showExtra ? '− Hide date & notes' : '+ Add due date & notes'}
        </button>
      </div>
      {showExtra && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-[#0a0a0b] border border-[#1e1e24]">
          <div>
            <label className="block text-slate-500 text-xs uppercase tracking-wider mb-1">Due date & time</label>
            <input
              type="datetime-local"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full bg-[#0d0d0f] text-white border border-[#1e1e24] px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-slate-500 text-xs uppercase tracking-wider mb-1">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes..."
              rows={2}
              className="w-full bg-[#0d0d0f] text-white border border-[#1e1e24] px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 resize-none placeholder-slate-500"
            />
          </div>
        </div>
      )}
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </form>
  );
}
