import { motion } from "framer-motion";
import { CheckCircle, Circle, Clock, Sparkles } from "lucide-react";
import { useTaskStore, usePanelStore } from "../../../store";

export function HomeTab() {
  const stats = useTaskStore((s) => s.getTaskStats());
  const todayTasks = useTaskStore((s) => s.getTodayTasks());
  const setActiveTab = usePanelStore((s) => s.setActiveTab);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-cb-text mb-1">
          欢迎回来
        </h2>
        <p className="text-sm text-cb-text-muted">
          今天是 {new Date().toLocaleDateString("zh-CN", { weekday: "long", month: "long", day: "numeric" })}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-cb-accent">{stats.completed}</div>
          <div className="text-xs text-cb-text-muted mt-1">已完成</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-cb-warning">{stats.pending}</div>
          <div className="text-xs text-cb-text-muted mt-1">待完成</div>
        </div>
        <div className="card p-4 text-center">
          <div className="text-2xl font-bold text-cb-text">{stats.total}</div>
          <div className="text-xs text-cb-text-muted mt-1">总计</div>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-cb-text">今日任务</h3>
          <button
            onClick={() => setActiveTab("tasks")}
            className="text-xs text-cb-accent hover:underline"
          >
            查看全部
          </button>
        </div>

        {todayTasks.length === 0 ? (
          <div className="card p-8 text-center">
            <Sparkles size={24} className="mx-auto text-cb-text-dim mb-2" />
            <p className="text-sm text-cb-text-muted">今天还没有任务</p>
            <p className="text-xs text-cb-text-dim mt-1">
              点击上方添加一个吧
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {todayTasks.slice(0, 5).map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="card p-3 flex items-center gap-3 hover:border-cb-border-hover transition-colors cursor-pointer"
              >
                {task.status === "completed" ? (
                  <CheckCircle size={16} className="text-cb-success flex-shrink-0" />
                ) : (
                  <Circle size={16} className="text-cb-text-dim flex-shrink-0" />
                )}
                <span
                  className={`text-sm flex-1 ${
                    task.status === "completed"
                      ? "line-through text-cb-text-muted"
                      : "text-cb-text"
                  }`}
                >
                  {task.title}
                </span>
                {task.priority === "high" || task.priority === "urgent" ? (
                  <span
                    className={`text-xs ${
                      task.priority === "urgent"
                        ? "text-cb-error"
                        : "text-cb-warning"
                    }`}
                  >
                    {task.priority === "urgent" ? "紧急" : "高"}
                  </span>
                ) : null}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="card p-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={14} className="text-cb-accent" />
          <h3 className="text-sm font-medium text-cb-text">快捷操作</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setActiveTab("tools")}
            className="btn btn-secondary text-xs py-2"
          >
            开发者工具
          </button>
          <button
            onClick={() => setActiveTab("memory")}
            className="btn btn-secondary text-xs py-2"
          >
            查看记忆
          </button>
        </div>
      </div>
    </div>
  );
}
