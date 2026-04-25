import { Home, Wrench, CheckSquare, Brain, Settings } from "lucide-react";
import { usePanelStore, type PanelTab } from "../../store";

const TABS: { id: PanelTab; label: string; icon: typeof Home }[] = [
  { id: "home", label: "首页", icon: Home },
  { id: "tools", label: "工具", icon: Wrench },
  { id: "tasks", label: "任务", icon: CheckSquare },
  { id: "memory", label: "记忆", icon: Brain },
  { id: "settings", label: "设置", icon: Settings },
];

export function PanelTabs() {
  const { activeTab, setActiveTab } = usePanelStore();

  return (
    <div className="flex items-center gap-1 px-4 py-2 border-b border-cb-border bg-cb-bg/50">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all ${
              isActive
                ? "bg-cb-accent/10 text-cb-accent"
                : "text-cb-text-muted hover:text-cb-text hover:bg-white/5"
            }`}
          >
            <Icon size={14} />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
