import { motion } from "framer-motion";
import { useState } from "react";
import { Brain, History, Plus } from "lucide-react";
import { useMemoryStore } from "../../store/memoryStore";
import { formatRelativeTime } from "../../utils/date";
import type { MemoryEntry, MemoryDimension } from "../../types/memory";

export function MemoryPanel() {
  const [activeView, setActiveView] = useState<"recent" | "all">("recent");
  const { getRecentMemories, memories } = useMemoryStore();

  const displayMemories = activeView === "recent" ? getRecentMemories(20) : memories;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Brain size={16} className="text-cb-accent" />
        <h3 className="text-sm font-medium text-cb-text">记忆面板</h3>
        <span className="text-xs text-cb-text-dim ml-auto">
          共 {memories.length} 条记忆
        </span>
      </div>

      <div className="flex gap-1">
        <button
          onClick={() => setActiveView("recent")}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors ${
            activeView === "recent"
              ? "bg-cb-accent/10 text-cb-accent"
              : "text-cb-text-muted hover:text-cb-text"
          }`}
        >
          <History size={12} />
          最近
        </button>
        <button
          onClick={() => setActiveView("all")}
          className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors ${
            activeView === "all"
              ? "bg-cb-accent/10 text-cb-accent"
              : "text-cb-text-muted hover:text-cb-text"
          }`}
        >
          <Brain size={12} />
          全部
        </button>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto">
        {displayMemories.length === 0 ? (
          <div className="card p-8 text-center">
            <Brain size={24} className="mx-auto text-cb-text-dim mb-2" />
            <p className="text-sm text-cb-text-muted">还没有记忆</p>
            <p className="text-xs text-cb-text-dim mt-1">
              点击宠物感知屏幕即可创建记忆
            </p>
          </div>
        ) : (
          displayMemories.map((memory) => (
            <MemoryCard key={memory.id} memory={memory} />
          ))
        )}
      </div>
    </div>
  );
}

function MemoryCard({ memory }: { memory: MemoryEntry }) {
  const { pinMemory, deleteMemory } = useMemoryStore();
  const [expanded, setExpanded] = useState(false);

  const dimensionColors: Record<MemoryDimension, string> = {
    user_profile: "#60a5fa",
    project_context: "#4ade80",
    bug_memory: "#f87171",
    code_snippet: "#fbbf24",
    dialogue: "#c084fc",
    work_rhythm: "#94a3b8",
    perception_record: "#D4A574",
  };

  const dimensionLabels: Record<MemoryDimension, string> = {
    user_profile: "画像",
    project_context: "项目",
    bug_memory: "Bug",
    code_snippet: "代码",
    dialogue: "对话",
    work_rhythm: "节奏",
    perception_record: "感知",
  };

  const color = dimensionColors[memory.dimension] || "#94a3b8";
  const label = dimensionLabels[memory.dimension] || memory.dimension;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card p-3 group cursor-pointer"
      onClick={() => setExpanded(!expanded)}
      style={{ borderLeftColor: color, borderLeftWidth: "2px" }}
    >
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-[10px] px-1.5 py-0.5 rounded font-medium"
              style={{ backgroundColor: `${color}20`, color }}
            >
              {label}
            </span>
            {memory.isPinned && (
              <span className="text-[10px] text-cb-accent">📌</span>
            )}
          </div>
          <p className={`text-sm text-cb-text leading-relaxed ${expanded ? "" : "line-clamp-2"}`}>
            {expanded ? memory.content : memory.summary}
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs text-cb-text-dim">
              {formatRelativeTime(memory.lastAccessedAt)}
            </span>
            {memory.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="tag text-[10px] px-1 py-0">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-1 mt-2 pt-2 border-t border-cb-border opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => { e.stopPropagation(); pinMemory(memory.id); }}
          className="text-xs px-2 py-1 rounded hover:bg-white/5 text-cb-text-muted hover:text-cb-accent"
        >
          {memory.isPinned ? "取消固定" : "固定"}
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); deleteMemory(memory.id); }}
          className="text-xs px-2 py-1 rounded hover:bg-white/5 text-cb-text-muted hover:text-cb-error ml-auto"
        >
          删除
        </button>
      </div>
    </motion.div>
  );
}
