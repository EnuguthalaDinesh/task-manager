'use client';

import { useState, useEffect } from 'react';
import { useTaskStore } from '../store/useTaskStore';

export default function Home() {
  const { tasks, activeFilter, addTask, toggleDone, setFilter } = useTaskStore();
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [hasMounted, setHasMounted] = useState(false);

  // Solves hydration mismatch from localStorage
  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title, priority);
    setTitle('');
    setPriority('Medium');
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'Pending') return task.status === 'pending';
    if (activeFilter === 'Done') return task.status === 'done';
    return true;
  });

  const getPriorityBadge = (prio) => {
    const styles = {
      Low: 'bg-green-100 text-green-800 border-green-200',
      Medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      High: 'bg-red-100 text-red-800 border-red-200',
    };
    return styles[prio] || styles.Medium;
  };

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 text-gray-900">
      <div className="max-w-2xl mx-auto space-y-8">
        
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-indigo-600">
            Task Manager
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Keep track of your core objectives effortlessly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <input
                type="text"
                required
                placeholder="Enter task title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              />
            </div>
            <div className="w-full sm:w-40">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-sm transition duration-150 active:scale-95"
            >
              Add Task
            </button>
          </div>
        </form>

        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <span className="text-sm font-medium text-gray-500">
            Showing {filteredTasks.length} task{filteredTasks.length !== 1 && 's'}
          </span>
          <div className="flex gap-1 bg-gray-200 p-1 rounded-lg text-sm">
            {['All', 'Pending', 'Done'].map((filter) => (
              <button
                key={filter}
                onClick={() => setFilter(filter)}
                className={`px-3 py-1.5 rounded-md font-medium transition ${
                  activeFilter === filter
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-100 shadow-sm">
              <p className="text-gray-400 font-medium">No tasks found matching "{activeFilter}"</p>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-center justify-between p-4 bg-white rounded-xl border transition shadow-sm hover:shadow-md ${
                  task.status === 'done' ? 'border-gray-200 bg-gray-50/50' : 'border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-4 flex-1 min-w-0">
                  <input
                    type="checkbox"
                    checked={task.status === 'done'}
                    onChange={() => toggleDone(task.id)}
                    className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 transition cursor-pointer"
                  />
                  <div className="truncate flex-1">
                    <p
                      className={`text-base font-medium truncate ${
                        task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-800'
                      }`}
                    >
                      {task.title}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 ml-4">
                  <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${getPriorityBadge(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded ${
                      task.status === 'done'
                        ? 'bg-gray-100 text-gray-600'
                        : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {task.status}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </main>
  );
}