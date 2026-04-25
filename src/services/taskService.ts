import { useTaskStore } from "../store/taskStore";
import type { Task, TaskPriority, TaskStatus } from "../types/task";
import { format } from "date-fns";

export function createTask(
  title: string,
  options?: {
    description?: string;
    priority?: TaskPriority;
    dueDate?: string;
    recurrence?: Task["recurrence"];
    tags?: string[];
  }
): string {
  const store = useTaskStore.getState();
  store.addTask({
    title,
    description: options?.description,
    status: "pending",
    priority: options?.priority || "medium",
    dueDate: options?.dueDate || format(new Date(), "yyyy-MM-dd"),
    recurrence: options?.recurrence || "none",
    tags: options?.tags || [],
  });
  return title;
}

export function completeTask(id: string): void {
  useTaskStore.getState().completeTask(id);
}

export function reopenTask(id: string): void {
  useTaskStore.getState().reopenTask(id);
}

export function deleteTask(id: string): void {
  useTaskStore.getState().deleteTask(id);
}

export function updateTask(id: string, updates: Partial<Task>): void {
  useTaskStore.getState().updateTask(id, updates);
}

export function getTodaySummary() {
  return useTaskStore.getState().getTaskStats();
}

export function getTasksForDate(date: string): Task[] {
  return useTaskStore.getState().getTasksForDate(date);
}

export function getCompletedTasks(): Task[] {
  return useTaskStore.getState().tasks.filter((t) => t.status === "completed");
}

export function getPendingTasks(): Task[] {
  return useTaskStore.getState().tasks.filter((t) => t.status === "pending");
}

export function generateRecurringTasks(): void {
  const store = useTaskStore.getState();
  const tasks = store.tasks;

  tasks
    .filter((t) => t.recurrence !== "none" && t.status === "completed")
    .forEach((task) => {
      const dueDate = new Date(task.dueDate || task.completedAt || new Date());
      const nextDate = new Date(dueDate);

      switch (task.recurrence) {
        case "daily":
          nextDate.setDate(nextDate.getDate() + 1);
          break;
        case "weekly":
          nextDate.setDate(nextDate.getDate() + 7);
          break;
        case "monthly":
          nextDate.setMonth(nextDate.getMonth() + 1);
          break;
      }

      if (nextDate <= new Date()) {
        store.addTask({
          title: task.title,
          description: task.description,
          status: "pending",
          priority: task.priority,
          dueDate: format(nextDate, "yyyy-MM-dd"),
          recurrence: task.recurrence,
          tags: task.tags,
        });
      }
    });
}
