import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Copy,
  Trash2,
  Edit3,
  X,
  Code,
  Check,
} from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { format } from "date-fns";

interface CodeSnippet {
  id: string;
  title: string;
  code: string;
  language: string;
  tags: string[];
  description?: string;
  createdAt: string;
  updatedAt: string;
}

const LANGUAGES = [
  "TypeScript", "JavaScript", "Python", "Rust", "Go", "Java",
  "C++", "C#", "Ruby", "PHP", "Swift", "Kotlin", "SQL",
  "Shell", "JSON", "YAML", "HTML", "CSS", "Markdown", "Other",
];

const PRESET_SNIPPETS: Omit<CodeSnippet, "id" | "createdAt" | "updatedAt">[] = [
  {
    title: "TypeScript 泛型约束",
    code: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}`,
    language: "TypeScript",
    tags: ["typescript", "generic"],
    description: "获取对象指定键的类型安全属性",
  },
  {
    title: "Python async/await",
    code: `import asyncio

async def fetch_data(url: str) -> dict:
    async with aiohttp.ClientSession() as session:
        async with session.get(url) as response:
            return await response.json()`,
    language: "Python",
    tags: ["python", "async"],
    description: "Python 异步请求模板",
  },
  {
    title: "Rust Error 处理",
    code: `fn main() -> Result<(), Box<dyn std::error::Error>> {
    let content = std::fs::read_to_string("file.txt")?;
    println!("{}", content);
    Ok(())
}`,
    language: "Rust",
    tags: ["rust", "error"],
    description: "Rust 错误处理的 ? 运算符用法",
  },
];

const storedSnippets: CodeSnippet[] = PRESET_SNIPPETS.map((s) => ({
  ...s,
  id: uuidv4(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}));

export function SnippetManager() {
  const [snippets, setSnippets] = useState<CodeSnippet[]>(storedSnippets);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedSnippet, setSelectedSnippet] = useState<CodeSnippet | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [newTitle, setNewTitle] = useState("");
  const [newCode, setNewCode] = useState("");
  const [newLang, setNewLang] = useState("TypeScript");
  const [newTags, setNewTags] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const filtered = snippets.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAdd = () => {
    if (!newTitle.trim() || !newCode.trim()) return;
    const snippet: CodeSnippet = {
      id: uuidv4(),
      title: newTitle.trim(),
      code: newCode,
      language: newLang,
      tags: newTags.split(",").map((t) => t.trim()).filter(Boolean),
      description: newDesc,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setSnippets((prev) => [snippet, ...prev]);
    setNewTitle("");
    setNewCode("");
    setNewTags("");
    setNewDesc("");
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    setSnippets((prev) => prev.filter((s) => s.id !== id));
    if (selectedSnippet?.id === id) setSelectedSnippet(null);
  };

  const handleCopy = async (snippet: CodeSnippet) => {
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopiedId(snippet.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {}
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <div className="relative flex-1">
          <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-cb-text-dim" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索代码片段..."
            className="input pl-8 text-xs h-8"
          />
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="btn btn-primary text-xs h-8 px-3"
        >
          <Plus size={12} />
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-3 card p-3 space-y-2"
          >
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="片段标题..."
              className="input text-xs"
              autoFocus
            />
            <textarea
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="代码..."
              className="input h-28 resize-none font-mono text-xs"
            />
            <div className="flex gap-2">
              <select
                value={newLang}
                onChange={(e) => setNewLang(e.target.value)}
                className="input text-xs flex-1"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <input
              value={newTags}
              onChange={(e) => setNewTags(e.target.value)}
              placeholder="标签，逗号分隔..."
              className="input text-xs"
            />
            <input
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="描述（可选）..."
              className="input text-xs"
            />
            <div className="flex gap-2">
              <button onClick={handleAdd} className="btn btn-primary text-xs flex-1">
                保存
              </button>
              <button onClick={() => setIsAdding(false)} className="btn btn-ghost text-xs">
                取消
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto space-y-2">
        {filtered.length === 0 ? (
          <div className="text-center py-8">
            <Code size={24} className="mx-auto text-cb-text-dim mb-2" />
            <p className="text-sm text-cb-text-muted">
              {searchQuery ? "没有找到匹配的片段" : "还没有代码片段"}
            </p>
          </div>
        ) : (
          filtered.map((snippet) => (
            <motion.div
              key={snippet.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`card p-3 group cursor-pointer transition-colors ${
                selectedSnippet?.id === snippet.id ? "border-cb-accent" : ""
              }`}
              onClick={() => setSelectedSnippet(snippet)}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-cb-text truncate">
                      {snippet.title}
                    </span>
                    <span className="tag text-[10px] flex-shrink-0">{snippet.language}</span>
                  </div>
                  <pre className="text-[11px] font-mono text-cb-text-muted bg-cb-elevated rounded p-2 overflow-hidden whitespace-pre-wrap line-clamp-2">
                    {snippet.code}
                  </pre>
                  {snippet.tags.length > 0 && (
                    <div className="flex gap-1 mt-1.5">
                      {snippet.tags.map((tag) => (
                        <span key={tag} className="tag text-[10px] px-1 py-0">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => { e.stopPropagation(); handleCopy(snippet); }}
                    className="p-1.5 rounded hover:bg-white/5 text-cb-text-muted hover:text-cb-accent"
                    title="复制代码"
                  >
                    {copiedId === snippet.id ? (
                      <Check size={12} className="text-cb-success" />
                    ) : (
                      <Copy size={12} />
                    )}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(snippet.id); }}
                    className="p-1.5 rounded hover:bg-white/5 text-cb-text-muted hover:text-cb-error"
                    title="删除"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
