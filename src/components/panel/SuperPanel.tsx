import { motion, AnimatePresence } from "framer-motion";
import { usePanelStore } from "../../store";
import { SearchBar } from "./SearchBar";
import { PanelTabs } from "./PanelTabs";
import { HomeTab } from "./tabs/HomeTab";
import { ToolsTab } from "./tabs/ToolsTab";
import { TasksTab } from "./tabs/TasksTab";
import { MemoryTab } from "./tabs/MemoryTab";
import { SettingsTab } from "./tabs/SettingsTab";
import { X } from "lucide-react";

export function SuperPanel() {
  const { isOpen, closePanel, activeTab } = usePanelStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9998]"
            onClick={closePanel}
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
            className="fixed top-[15%] left-1/2 -translate-x-1/2 w-[640px] max-w-[90vw] max-h-[70vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl z-[9999]"
            style={{
              background: "rgba(17, 17, 24, 0.95)",
              backdropFilter: "blur(30px)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex items-center gap-3 p-4 border-b border-cb-border">
              <SearchBar />
              <button
                onClick={closePanel}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors text-cb-text-muted hover:text-cb-text"
              >
                <X size={18} />
              </button>
            </div>

            <PanelTabs />

            <div className="flex-1 overflow-y-auto p-4">
              {activeTab === "home" && <HomeTab />}
              {activeTab === "tools" && <ToolsTab />}
              {activeTab === "tasks" && <TasksTab />}
              {activeTab === "memory" && <MemoryTab />}
              {activeTab === "settings" && <SettingsTab />}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
