import TodoList from '../components/TodoList';

export default function DashboardTodos() {
  return (
    <>
      <p className="text-red-400 text-xs uppercase tracking-[0.3em] mb-2">Hazlo</p>
      <h1 className="text-2xl font-semibold tracking-tight text-white mb-6">Tasks</h1>
      <div className="bg-[#0d0d0f] border border-[#1e1e24] p-6">
        <TodoList />
      </div>
    </>
  );
}
