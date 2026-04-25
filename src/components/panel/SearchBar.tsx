import { Search } from "lucide-react";
import { usePanelStore } from "../../store";

export function SearchBar() {
  const { searchQuery, setSearchQuery } = usePanelStore();

  return (
    <div className="flex-1 relative">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-cb-text-dim"
      />
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="搜索代码片段、任务、工具..."
        className="w-full pl-9 pr-4 py-2 bg-cb-elevated border border-cb-border rounded-xl text-sm text-cb-text placeholder:text-cb-text-dim focus:outline-none focus:border-cb-accent transition-colors"
        autoFocus
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-cb-text-dim">
        <kbd className="px-1.5 py-0.5 bg-cb-bg rounded border border-cb-border text-[10px]">
          Esc
        </kbd>
      </div>
    </div>
  );
}
