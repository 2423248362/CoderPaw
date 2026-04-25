import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  CheckCircle,
  Circle,
  Trash2,
  Edit3,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useTaskStore } from "../../../store";
import { format, addDays, subDays } from "date-fns";
import type { Task, TaskPriority } from "../../../types/task";

const PRIORITY_OPTIONS: { value: TaskPriority; label: string; color: string }[] = [
  { value: "urgent", label: "紧急", color: "cb-error" },
  { value: "high", label: "高", color: "cb-warning" },
  { value: "medium", label: "中", color: "cb-info" },
  { value: "low", label: "低", color: "cb-success" },
];

export function TasksTab() {
  const {
    selectedDate,
    setSelectedDate,
    getTasksForDate,
    addTask,
    completeTask,
    reopenTask,
    deleteTask,
  } = useTaskStore();

  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newPriority, setNewPriority] = useState<TaskPriority>("medium");

  const tasks = getTasksForDate(selectedDate);

  const handlePrevDay = () =>
    setSelectedDate(format(subDays(new Date(selectedDate), 1), "yyyy-MM-dd"));
  const handleNextDay = () =>
    setSelectedDate(format(addDays(new Date(selectedDate), 1), "yyyy-MM-dd"));
  const handleToday = () => setSelectedDate(format(new Date(), "yyyy-MM-dd"));

  const handleAddTask = () => {
    if (!newTitle.trim()) return;
    addTask({
      title: newTitle.trim(),
      status: "pending",
      priority: newPriority,
      dueDate: selectedDate,
      recurrence: "none",
      tags: [],
    });
    setNewTitle("");
    setNewPriority("medium");
    setIsAdding(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-cb-text">任务管理</h2>
        <button
          onClick={() => setIsAdding(true)}
          className="btn btn-primary text-xs py-1.5"
        >
          <Plus size={14} /> 新任务
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={handlePrevDay} className="btn btn-ghost p-2">
          <ChevronLeft size={16} />
        </button>
        <div className="flex-1 text-center">
          <div className="text-sm font-medium text-cb-text">
            {format(new Date(selectedDate), "yyyy 年 MM 月 dd 日")}
          </div>
          <div className="text-xs text-cb-text-muted">
            {format(new Date(selectedDate), "EEEE")}
          </div>
        </div>
        <button onClick={handleNextDay} className="btn btn-ghost p-2">
          <ChevronRight size={16} />
        </button>
      </div>

      <button
        onClick={handleToday}
        className="w-full text-xs text-cb-accent hover:underline py-1"
      >
        回到今天
      </button>

      {isAdding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="card p-4 space-y-3"
        >
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="任务标题..."
            className="input"
            autoFocus
            onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
          />
          <div className="flex items-center gap-2">
            <span className="text-xs text-cb-text-muted">优先级:</span>
            {PRIORITY_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setNewPriority(opt.value)}
                className={`text-xs px-2 py-1 rounded ${
                  newPriority === opt.value
                    ? `bg-${opt.color}/10 text-${opt.color}`
                    : "text-cb-text-muted"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={handleAddTask} className="btn btn-primary text-xs">
              添加
            </button>
            <button onClick={() => setIsAdding(false)} className="btn btn-ghost text-xs">
              取消
            </button>
          </div>
        </motion.div>
      )}

      <div className="space-y-2">
        {tasks.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-sm text-cb-text-muted">这一天没有任务</p>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() =>
                task.status === "completed" ? reopenTask(task.id) : completeTask(task.id)
              }
              onDelete={() => deleteTask(task.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}

function TaskItem({
  task,
  onToggle,
  onDelete,
}: {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
}) {
  const priorityColor = PRIORITY_OPTIONS.find((p) => p.value === task.priority)?.color || "cb-info";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="card p-3 flex items-center gap-3 group"
    >
      <button
        onClick={onToggle}
        className="flex-shrink-0 transition-colors"
      >
        {task.status === "completed" ? (
          <CheckCircle size={18} className="text-cb-success" />
        ) : (
          <Circle size={18} className="text-cb-text-dim hover:text-cb-accent" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm truncate ${
            task.status === "completed"
              ? "line-through text-cb-text-muted"
              : "text-cb-text"
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-cb-text-dim truncate mt-0.5">
            {task.description}
          </p>
        )}
      </div>

      <span
        className={`text-xs px-1.5 py-0.5 rounded bg-${priorityColor}/10 text-${priorityColor}`}
      >
        {PRIORITY_OPTIONS.find((p) => p.value === task.priority)?.label}
      </span>

      <button
        onClick={onDelete}
        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-white/10 text-cb-text-dim hover:text-cb-error"
      >
        <Trash2 size={14} />
      </button>
    </motion.div>
  );
}
