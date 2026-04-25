import { motion } from "framer-motion";
import { Eye, Sparkles, CheckCircle, Clock, X } from "lucide-react";
import { useState } from "react";
import type { PerceptionResult, SceneType } from "../../types/perception";
import { formatRelativeTime } from "../../utils/date";

interface PerceptionViewProps {
  result: PerceptionResult;
  onClose: () => void;
  onSaveToMemory: () => void;
  onGenerateTask: () => void;
}

const SCENE_LABELS: Record<SceneType, { label: string; color: string; icon: string }> = {
  code_editing: { label: "代码编辑", color: "cb-info", icon: "IDE" },
  error_message: { label: "报错信息", color: "cb-error", icon: "BUG" },
  documentation: { label: "文档阅读", color: "cb-success", icon: "DOC" },
  terminal_output: { label: "终端输出", color: "cb-warning", icon: "TERM" },
  general_desktop: { label: "普通桌面", color: "cb-text-muted", icon: "DESK" },
  web_browsing: { label: "网页浏览", color: "cb-accent", icon: "WEB" },
};

export function PerceptionView({ result, onClose, onSaveToMemory, onGenerateTask }: PerceptionViewProps) {
  const sceneInfo = SCENE_LABELS[result.sceneType] || SCENE_LABELS.general_desktop;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye size={16} className="text-cb-accent" />
          <h3 className="text-sm font-medium text-cb-text">感知分析结果</h3>
          <span className={`text-xs px-2 py-0.5 rounded bg-${sceneInfo.color}/10 text-${sceneInfo.color}`}>
            {sceneInfo.icon}
          </span>
        </div>
        <button onClick={onClose} className="p-1 rounded hover:bg-white/5">
          <X size={14} className="text-cb-text-dim" />
        </button>
      </div>

      <div className="card p-4 space-y-3">
        <div>
          <div className="text-xs text-cb-text-muted mb-1">
            场景识别 — {sceneInfo.label}
          </div>
          <div className="text-sm text-cb-text font-medium">{result.summary}</div>
          <div className="text-xs text-cb-text-dim mt-1">
            置信度: {Math.round(result.confidence * 100)}%
          </div>
        </div>

        {result.keyInfo.length > 0 && (
          <div>
            <div className="text-xs text-cb-text-muted mb-2">关键信息</div>
            <div className="space-y-1">
              {result.keyInfo.map((info, i) => (
                <div key={i} className="flex items-start gap-2 text-xs">
                  <span className="text-cb-text-muted min-w-16">{info.label}:</span>
                  <code className="text-cb-text bg-cb-elevated px-1.5 py-0.5 rounded flex-1 overflow-x-auto">
                    {info.value}
                  </code>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.suggestions.length > 0 && (
          <div>
            <div className="text-xs text-cb-text-muted mb-2">建议操作</div>
            <div className="space-y-1">
              {result.suggestions.map((suggestion, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-cb-text">
                  <Sparkles size={10} className="text-cb-accent flex-shrink-0" />
                  {suggestion}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <button onClick={onSaveToMemory} className="btn btn-secondary text-xs flex-1">
          保存到记忆
        </button>
        <button onClick={onGenerateTask} className="btn btn-primary text-xs flex-1">
          生成任务
        </button>
      </div>
    </motion.div>
  );
}
