import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useTaskStore = create(
  persist(
    (set) => ({
      tasks: [],
      activeFilter: 'All', // 'All' | 'Pending' | 'Done'

      addTask: (title, priority) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: crypto.randomUUID(),
              title,
              priority,
              status: 'pending',
            },
          ],
        })),

      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, status: task.status === 'done' ? 'pending' : 'done' }
              : task
          ),
        })),

      setFilter: (filter) => set({ activeFilter: filter }),
    }),
    {
      name: 'task-manager-storage', // Key used in localStorage
    }
  )
);