import { invoke } from "@tauri-apps/api/core";
import type { ScreenCapture } from "../types/perception";

export interface CaptureScreenResult {
  success: boolean;
  data?: ScreenCapture;
  error?: string;
}

export async function captureScreen(): Promise<CaptureScreenResult> {
  try {
    const result = await invoke<string>("capture_screen");
    const data = JSON.parse(result) as ScreenCapture;
    return { success: true, data };
  } catch (err) {
    return { success: false, error: String(err) };
  }
}

export async function getActiveWindowInfo(): Promise<{
  title: string;
  processName: string;
} | null> {
  try {
    const result = await invoke<string>("get_active_window");
    return JSON.parse(result);
  } catch {
    return null;
  }
}
