import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Pin,
  Trash2,
  Download,
  Brain,
  Tag,
  Clock,
} from "lucide-react";
import { useMemoryStore } from "../../../store";
import { formatRelativeTime } from "../../../utils/date";
import type { MemoryEntry, MemoryDimension } from "../../../types/memory";

const DIMENSION_LABELS: Record<MemoryDimension, { label: string; icon: string }> = {
  user_profile: { label: "用户画像", icon: "👤" },
  project_context: { label: "项目上下文", icon: "📁" },
  bug_memory: { label: "踩坑记录", icon: "🐛" },
  code_snippet: { label: "代码片段", icon: "📝" },
  dialogue: { label: "对话记忆", icon: "💬" },
  work_rhythm: { label: "工作节奏", icon: "⏰" },
  perception_record: { label: "感知记录", icon: "👁️" },
};

export function MemoryTab() {
  const { searchQuery, setSearchQuery, searchMemories, memories, getRecentMemories } =
    useMemoryStore();

  const [activeDimension, setActiveDimension] = useState<MemoryDimension | "all">("all");

  const displayMemories = searchQuery
    ? searchMemories(searchQuery).map((r) => r.entry)
    : activeDimension === "all"
    ? getRecentMemories(20)
    : memories.filter((m) => m.dimension === activeDimension);

  const handleExport = () => {
    const data = JSON.stringify({ memories }, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `coderpet-memories-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-cb-text">记忆面板</h2>
        <button onClick={handleExport} className="btn btn-ghost text-xs">
          <Download size={14} /> 导出
        </button>
      </div>

      <div className="relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cb-text-dim" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="搜索记忆..."
          className="input pl-9 text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => setActiveDimension("all")}
          className={`text-xs px-2 py-1 rounded ${
            activeDimension === "all"
              ? "bg-cb-accent/10 text-cb-accent"
              : "text-cb-text-muted hover:text-cb-text"
          }`}
        >
          全部
        </button>
        {(Object.keys(DIMENSION_LABELS) as MemoryDimension[]).map((dim) => (
          <button
            key={dim}
            onClick={() => setActiveDimension(dim)}
            className={`text-xs px-2 py-1 rounded ${
              activeDimension === dim
                ? "bg-cb-accent/10 text-cb-accent"
                : "text-cb-text-muted hover:text-cb-text"
            }`}
          >
            {DIMENSION_LABELS[dim].icon} {DIMENSION_LABELS[dim].label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {displayMemories.length === 0 ? (
          <div className="card p-8 text-center">
            <Brain size={24} className="mx-auto text-cb-text-dim mb-2" />
            <p className="text-sm text-cb-text-muted">
              {searchQuery ? "没有找到相关记忆" : "还没有记忆"}
            </p>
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
  const info = DIMENSION_LABELS[memory.dimension];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card p-3 group"
    >
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs">
              {info.icon} {info.label}
            </span>
            {memory.isPinned && (
              <Pin size={10} className="text-cb-accent" />
            )}
          </div>
          <p className="text-sm text-cb-text line-clamp-2">{memory.summary}</p>
          <div className="flex items-center gap-2 mt-2">
            <Clock size={10} className="text-cb-text-dim" />
            <span className="text-xs text-cb-text-dim">
              {formatRelativeTime(memory.lastAccessedAt)}
            </span>
            {memory.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="tag text-[10px] px-1 py-0">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => pinMemory(memory.id)}
            className="p-1 rounded hover:bg-white/10 text-cb-text-dim hover:text-cb-accent"
          >
            <Pin size={12} />
          </button>
          <button
            onClick={() => deleteMemory(memory.id)}
            className="p-1 rounded hover:bg-white/10 text-cb-text-dim hover:text-cb-error"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
