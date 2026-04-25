import { useEffect } from "react";
import { listen } from "@tauri-apps/api/event";
import { usePanelStore, usePetStore, useSettingsStore } from "./store";
import { SuperPanel } from "./components/panel/SuperPanel";
import { Pet } from "./components/pet/Pet";
import { Onboarding } from "./components/onboarding/Onboarding";
import "./styles/globals.css";

function App() {
  const isFirstLaunch = useSettingsStore((s) => s.settings.firstLaunch);
  const completeOnboarding = useSettingsStore((s) => s.completeFirstLaunch);

  useEffect(() => {
    const setupListeners = async () => {
      const unlistenPanel = await listen("toggle-panel", () => {
        usePanelStore.getState().togglePanel();
      });

      return () => {
        unlistenPanel();
      };
    };

    const cleanup = setupListeners();
    return () => {
      cleanup.then((fn) => fn && fn());
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const { isOpen } = usePanelStore.getState();
        if (isOpen) {
          usePanelStore.getState().closePanel();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (isFirstLaunch) {
    return <Onboarding onComplete={completeOnboarding} />;
  }

  return (
    <div className="app-container w-full h-full relative gradient-bg">
      <Pet />
      <SuperPanel />
    </div>
  );
}

export default App;
