import Navbar from '../components/Navbar';
import TodoList from '../components/TodoList';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">My Todos</h1>
        <div className="bg-gray-800 rounded-2xl shadow-lg p-6">
          <TodoList />
        </div>
      </main>
    </div>
  );
}
