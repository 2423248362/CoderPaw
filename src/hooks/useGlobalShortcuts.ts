import { useEffect, useRef, useCallback } from "react";
import { usePanelStore } from "../store";

export function useGlobalShortcuts() {
  const { isOpen, closePanel, togglePanel } = usePanelStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closePanel();
      }

      if (e.altKey && e.code === "Space") {
        e.preventDefault();
        togglePanel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closePanel, togglePanel]);
}
