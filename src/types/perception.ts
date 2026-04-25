export type SceneType =
  | "code_editing"
  | "error_message"
  | "documentation"
  | "terminal_output"
  | "general_desktop"
  | "web_browsing";

export interface PerceptionResult {
  id: string;
  sceneType: SceneType;
  confidence: number;
  summary: string;
  keyInfo: KeyInfo[];
  suggestions: string[];
  relatedMemories: string[];
  rawResponse?: string;
  createdAt: string;
}

export interface KeyInfo {
  label: string;
  value: string;
  type: "text" | "code" | "url" | "error_type" | "file_path" | "command";
}

export interface ScreenCapture {
  base64: string;
  width: number;
  height: number;
  timestamp: string;
}

export interface PerceptionContext {
  activeWindow?: {
    title: string;
    processName: string;
  };
  selectedText?: string;
  recentMemories?: string[];
}
