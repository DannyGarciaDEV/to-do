import { useState, useEffect } from 'react';
import api from '../api/axios';
import AddTodo from './AddTodo';
import TodoItem from './TodoItem';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTodos = async () => {
    try {
      const { data } = await api.get('/todos');
      setTodos(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load todos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  if (loading) {
    return (
      <p className="text-slate-500 text-sm uppercase tracking-wider py-8">Loading...</p>
    );
  }

  return (
    <div className="space-y-4">
      <AddTodo onAdded={fetchTodos} />
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <ul className="divide-y divide-[#1e1e24]">
        {todos.length === 0 ? (
          <li className="py-6 text-slate-500 text-center text-sm uppercase tracking-wider">No tasks yet. Add one above.</li>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onUpdate={fetchTodos}
              onDelete={fetchTodos}
            />
          ))
        )}
      </ul>
    </div>
  );
}
