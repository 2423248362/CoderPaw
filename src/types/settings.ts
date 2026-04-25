export type ThemeMode = "light" | "dark" | "system";
export type ApiProvider = "openai" | "claude" | "gemini" | "local";

export interface ApiConfig {
  provider: ApiProvider;
  apiKey?: string;
  baseUrl?: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface UserSettings {
  theme: ThemeMode;
  apiConfig: ApiConfig;
  petSettings: PetSettings;
  panelSettings: PanelSettings;
  perceptionSettings: PerceptionSettings;
  notificationSettings: NotificationSettings;
  dataSettings: DataSettings;
  firstLaunch: boolean;
}

export interface PetSettings {
  petName: string;
  personality: "enthusiastic_geek";
  soundEnabled: boolean;
  autoStartEnabled: boolean;
  minimizeToTray: boolean;
  emotionNotification: boolean;
}

export interface PanelSettings {
  hotkey: string;
  defaultTab: "home" | "tools" | "tasks" | "memory" | "settings";
  showTodayTasks: boolean;
  showQuickTools: boolean;
  showAiAssistant: boolean;
}

export interface PerceptionSettings {
  autoRecord: boolean;
  sceneTypes: string[];
  memoryRetentionDays: number;
  maxMemories: number;
}

export interface NotificationSettings {
  taskReminders: boolean;
  petInteraction: boolean;
  newsUpdates: boolean;
  soundAlerts: boolean;
}

export interface DataSettings {
  autoBackup: boolean;
  backupIntervalHours: number;
  exportFormat: "json" | "markdown";
  dataDirectory: string;
}

export const DEFAULT_SETTINGS: UserSettings = {
  theme: "dark",
  apiConfig: {
    provider: "openai",
    model: "gpt-4o",
    maxTokens: 2048,
    temperature: 0.7,
  },
  petSettings: {
    petName: "小P",
    personality: "enthusiastic_geek",
    soundEnabled: false,
    autoStartEnabled: false,
    minimizeToTray: true,
    emotionNotification: true,
  },
  panelSettings: {
    hotkey: "Alt+Space",
    defaultTab: "home",
    showTodayTasks: true,
    showQuickTools: true,
    showAiAssistant: true,
  },
  perceptionSettings: {
    autoRecord: true,
    sceneTypes: ["code_editing", "error_message", "documentation"],
    memoryRetentionDays: 30,
    maxMemories: 1000,
  },
  notificationSettings: {
    taskReminders: true,
    petInteraction: true,
    newsUpdates: false,
    soundAlerts: false,
  },
  dataSettings: {
    autoBackup: true,
    backupIntervalHours: 24,
    exportFormat: "json",
    dataDirectory: "",
  },
  firstLaunch: true,
};
