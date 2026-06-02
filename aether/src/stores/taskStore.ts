import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { createChromeStorage } from '../services/storageService';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  order: number;
}

export interface TaskActions {
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (fromIndex: number, toIndex: number) => void;
  resetTasks: () => void;
}

export type TaskState = {
  tasks: Task[];
} & TaskActions;

export const DEFAULT_TASKS: Task[] = [
  { id: '1', title: 'Welcome to Aether ✨', completed: false, createdAt: Date.now(), order: 0 },
  { id: '2', title: 'Set your daily focus above', completed: false, createdAt: Date.now(), order: 1 },
  { id: '3', title: 'Explore the dashboard widgets', completed: false, createdAt: Date.now(), order: 2 },
];

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: DEFAULT_TASKS,
      addTask: (title) => set((state) => ({
        tasks: [
          ...state.tasks,
          {
            id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
            title,
            completed: false,
            createdAt: Date.now(),
            order: state.tasks.length,
          },
        ],
      })),
      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        ),
      })),
      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      })),
      resetTasks: () => set({ tasks: DEFAULT_TASKS }),
      reorderTasks: (fromIndex, toIndex) => set((state) => {
        const newTasks = [...state.tasks];
        const [movedTask] = newTasks.splice(fromIndex, 1);
        newTasks.splice(toIndex, 0, movedTask);
        return {
          tasks: newTasks.map((task, index) => ({ ...task, order: index })),
        };
      }),
    }),
    {
      name: 'aether.tasks',
      storage: createChromeStorage<TaskState>(),
    }
  )
);
