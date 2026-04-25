import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import { format } from "date-fns";
import type { Task, TaskView, TaskStatus, TaskPriority } from "../types/task";

interface TaskStore {
  tasks: Task[];
  activeView: TaskView;
  selectedDate: string;
  filterStatus: TaskStatus | null;

  addTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;
  reopenTask: (id: string) => void;
  setActiveView: (view: TaskView) => void;
  setSelectedDate: (date: string) => void;
  setFilterStatus: (status: TaskStatus | null) => void;
  getTasksForDate: (date: string) => Task[];
  getTodayTasks: () => Task[];
  getTaskStats: () => { total: number; completed: number; pending: number };
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: [],
      activeView: "day",
      selectedDate: format(new Date(), "yyyy-MM-dd"),
      filterStatus: null,

      addTask: (taskData) => {
        const now = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss");
        const task: Task = {
          ...taskData,
          id: uuidv4(),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ tasks: [...state.tasks, task] }));
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? { ...t, ...updates, updatedAt: format(new Date(), "yyyy-MM-dd'T'HH:mm:ss") }
              : t
          ),
        }));
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        }));
      },

      completeTask: (id) => {
        const now = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss");
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? { ...t, status: "completed" as TaskStatus, completedAt: now, updatedAt: now }
              : t
          ),
        }));
      },

      reopenTask: (id) => {
        const now = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss");
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? {
                  ...t,
                  status: "pending" as TaskStatus,
                  completedAt: undefined,
                  updatedAt: now,
                }
              : t
          ),
        }));
      },

      setActiveView: (view) => set({ activeView: view }),

      setSelectedDate: (date) => set({ selectedDate: date }),

      setFilterStatus: (status) => set({ filterStatus: status }),

      getTasksForDate: (date) => {
        const { tasks, filterStatus } = get();
        return tasks.filter((t) => {
          const matchesDate = t.dueDate
            ? t.dueDate.startsWith(date)
            : t.createdAt.startsWith(date);
          const matchesStatus = filterStatus ? t.status === filterStatus : true;
          return matchesDate && matchesStatus;
        });
      },

      getTodayTasks: () => {
        const today = format(new Date(), "yyyy-MM-dd");
        return get().getTasksForDate(today);
      },

      getTaskStats: () => {
        const today = format(new Date(), "yyyy-MM-dd");
        const todayTasks = get().getTasksForDate(today);
        return {
          total: todayTasks.length,
          completed: todayTasks.filter((t) => t.status === "completed").length,
          pending: todayTasks.filter((t) => t.status !== "completed").length,
        };
      },
    }),
    {
      name: "coderpet-task-store",
      partialize: (state) => ({
        tasks: state.tasks,
        activeView: state.activeView,
        selectedDate: state.selectedDate,
      }),
    }
  )
);
