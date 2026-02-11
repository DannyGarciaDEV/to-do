import { useState } from 'react';
import api from '../api/axios';

function toDatetimeLocal(d) {
  if (d == null || d === '') return '';
  const date = new Date(d);
  if (isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return (
    date.getFullYear() + '-' +
    pad(date.getMonth() + 1) + '-' +
    pad(date.getDate()) + 'T' +
    pad(date.getHours()) + ':' +
    pad(date.getMinutes())
  );
}

function formatDue(d) {
  if (!d) return null;
  const date = new Date(d);
  if (isNaN(date.getTime())) return null;
  return date.toLocaleString(undefined, {
    dateStyle: 'short',
    timeStyle: 'short',
  });
}

export default function TodoItem({ todo, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDueDate, setEditDueDate] = useState(toDatetimeLocal(todo.dueDate));
  const [editNotes, setEditNotes] = useState(String(todo.notes || ''));
  const [editStatus, setEditStatus] = useState(todo.status || 'backlog');
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const nextCompleted = !todo.completed;
      await api.put('/todos/' + todo._id, {
        completed: nextCompleted,
        status: nextCompleted ? 'done' : (todo.status === 'done' ? 'in_progress' : todo.status || 'backlog'),
      });
      if (onUpdate) onUpdate();
    } finally {
      setLoading(false);
    }
  };

  const startEdit = () => {
    setEditTitle(todo.title);
    setEditDueDate(toDatetimeLocal(todo.dueDate));
    setEditNotes(String(todo.notes || ''));
    setEditStatus(todo.status || 'backlog');
    setEditing(true);
  };

  const handleSaveEdit = async () => {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    setLoading(true);
    try {
      const payload = {
        title: trimmed,
        notes: typeof editNotes === 'string' ? editNotes.trim() : '',
        dueDate: editDueDate ? new Date(editDueDate).toISOString() : null,
        status: editStatus,
      };
      await api.put('/todos/' + todo._id, payload);
      if (onUpdate) onUpdate();
      setEditing(false);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditTitle(todo.title);
    setEditDueDate(toDatetimeLocal(todo.dueDate));
    setEditNotes(String(todo.notes || ''));
    setEditStatus(todo.status || 'backlog');
    setEditing(false);
  };

  const handleDelete = async () => {
    if (loading) return;
    setLoading(true);
    try {
      await api.delete('/todos/' + todo._id);
      if (onDelete) onDelete();
    } finally {
      setLoading(false);
    }
  };

  const notesStr = String(todo.notes != null ? todo.notes : '').trim();
  const hasDue = todo.dueDate && !isNaN(new Date(todo.dueDate).getTime());
  const status = todo.status || 'backlog';
  const statusStyles = {
    backlog: 'bg-red-950/60 text-red-300/90 border-red-800',
    in_progress: 'bg-red-900/60 text-red-300 border-red-700',
    done: 'bg-red-800/60 text-red-200 border-red-600',
  };
  const statusLabel = { backlog: 'Add progress', in_progress: 'In progress', done: 'Done' };

  function formatDuration(createdAt, completedAt) {
    if (!createdAt || !completedAt) return null;
    const a = new Date(createdAt).getTime();
    const b = new Date(completedAt).getTime();
    if (isNaN(a) || isNaN(b) || b < a) return null;
    const ms = b - a;
    const min = Math.floor(ms / 60000);
    const h = Math.floor(min / 60);
    const d = Math.floor(h / 24);
    if (d > 0) return d + ' day' + (d !== 1 ? 's' : '');
    if (h > 0) return h + 'h ' + (min % 60) + 'm';
    if (min > 0) return min + ' min';
    return '< 1 min';
  }
  const duration = todo.completed && todo.completedAt ? formatDuration(todo.createdAt, todo.completedAt) : null;

  return (
    <li className="border-b border-[#1e1e24] last:border-0">
      <div className="flex items-center gap-3 py-2">
        <input
          type="checkbox"
          checked={!!todo.completed}
          onChange={handleToggle}
          disabled={loading}
          className="w-5 h-5 rounded border-[#1e1e24] bg-[#0a0a0b] text-red-500 focus:ring-red-500/50 shrink-0"
        />
        {editing ? (
          <div className="flex-1 min-w-0 space-y-2">
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Title"
              className="w-full bg-[#0a0a0b] text-white border border-[#1e1e24] px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-500 text-xs uppercase tracking-wider mb-0.5">Status</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="w-full bg-[#0a0a0b] text-white border border-[#1e1e24] px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50"
                >
                  <option value="backlog">Add progress</option>
                  <option value="in_progress">In progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-500 text-xs uppercase tracking-wider mb-0.5">Due date & time</label>
                <input
                  type="datetime-local"
                  value={editDueDate}
                  onChange={(e) => setEditDueDate(e.target.value)}
                  className="w-full bg-[#0a0a0b] text-white border border-[#1e1e24] px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50"
                />
              </div>
            </div>
            <div>
              <label className="block text-slate-500 text-xs uppercase tracking-wider mb-0.5">Notes</label>
              <textarea
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Notes..."
                rows={2}
                className="w-full bg-[#0a0a0b] text-white border border-[#1e1e24] px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500/50 resize-none placeholder-slate-500"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSaveEdit}
                disabled={loading || !editTitle.trim()}
                className="border border-red-500/50 text-red-400 hover:bg-red-500/10 px-3 py-1.5 text-sm uppercase tracking-wider transition disabled:opacity-60"
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleCancelEdit}
                className="border border-[#1e1e24] text-slate-400 hover:bg-white/5 px-3 py-1.5 text-sm uppercase tracking-wider transition"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  onClick={startEdit}
                  className={'cursor-pointer ' + (todo.completed ? 'line-through opacity-60' : '')}
                >
                  {todo.title}
                </span>
                <span className={'text-xs px-2 py-0.5 rounded-md border ' + (statusStyles[status] || statusStyles.backlog)}>
                  {statusLabel[status] || status}
                </span>
              </div>
              <div className="mt-1 text-sm text-slate-500 space-y-0.5">
                <div>Due: {hasDue ? formatDue(todo.dueDate) : '—'}</div>
                <div className="text-slate-400">{notesStr ? notesStr : '—'}</div>
                {duration && (
                  <div className="text-red-400 text-xs">Finished in {duration}</div>
                )}
              </div>
            </div>
            <div className="flex gap-1 shrink-0">
              <button
                type="button"
                onClick={startEdit}
                disabled={loading}
                className="border border-[#1e1e24] text-slate-400 hover:bg-white/5 px-3 py-1 text-sm uppercase tracking-wider transition disabled:opacity-60"
                title="Edit"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={loading}
                className="border border-red-500/50 text-red-400 hover:bg-red-500/10 px-3 py-1 text-sm uppercase tracking-wider transition disabled:opacity-60"
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    </li>
  );
}
