export type TaskPriority = "low" | "medium" | "high" | "urgent";
export type TaskStatus = "pending" | "in_progress" | "completed" | "cancelled";
export type TaskView = "day" | "week" | "month" | "year";
export type RecurrenceType = "none" | "daily" | "weekly" | "monthly" | "yearly";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string; // ISO date string
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  recurrence: RecurrenceType;
  recurrenceEndDate?: string;
  parentId?: string;
  tags: string[];
  notes?: string;
}

export interface TaskFilter {
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  tags?: string[];
}

export interface DayTaskSummary {
  date: string;
  total: number;
  completed: number;
  inProgress: number;
}

export interface YearGoal {
  id: string;
  title: string;
  description?: string;
  targetDate: string;
  progress: number;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  targetDate: string;
  completed: boolean;
  relatedTaskIds: string[];
}
