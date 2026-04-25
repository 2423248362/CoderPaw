export * from "./pet";
export * from "./task";
export * from "./memory";
export * from "./perception";
export * from "./settings";

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

export interface AppVersion {
  version: string;
  buildNumber: string;
  releaseDate: string;
}

export interface SystemInfo {
  os: string;
  arch: string;
  memory: number;
  cpuCores: number;
}
