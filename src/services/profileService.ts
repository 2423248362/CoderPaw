import { useMemoryStore } from "../store/memoryStore";
import { useSettingsStore } from "../store/settingsStore";
import type { UserProfile } from "../types/memory";

export function getUserProfile(): UserProfile | null {
  return useMemoryStore.getState().userProfile;
}

export function saveUserProfile(profile: Partial<UserProfile>): void {
  const existing = useMemoryStore.getState().userProfile;
  const now = new Date().toISOString();

  const newProfile: UserProfile = {
    id: existing?.id || crypto.randomUUID(),
    techStack: profile.techStack || existing?.techStack || [],
    careerDirection: profile.careerDirection || existing?.careerDirection || "",
    learningGoals: profile.learningGoals || existing?.learningGoals || "",
    workPreferences: profile.workPreferences || existing?.workPreferences || [],
    interactionStyle: profile.interactionStyle || existing?.interactionStyle || "mixed",
    activeHours: profile.activeHours || existing?.activeHours || { start: "09:00", end: "18:00" },
    createdAt: existing?.createdAt || now,
    updatedAt: now,
  };

  useMemoryStore.getState().setUserProfile(newProfile);
}

export function addTechStack(tech: string): void {
  const profile = getUserProfile();
  if (!profile) return;

  const techStack = [...new Set([...profile.techStack, tech])];
  saveUserProfile({ techStack });
}

export function removeTechStack(tech: string): void {
  const profile = getUserProfile();
  if (!profile) return;

  const techStack = profile.techStack.filter((t) => t !== tech);
  saveUserProfile({ techStack });
}

export function isFirstLaunch(): boolean {
  return useSettingsStore.getState().settings.firstLaunch;
}

export function completeOnboarding(): void {
  useSettingsStore.getState().completeFirstLaunch();
}

export function getPersonalityContext(): string {
  const profile = getUserProfile();
  const settings = useSettingsStore.getState().settings;

  const context: string[] = [];

  if (profile?.techStack?.length) {
    context.push(`用户技术栈: ${profile.techStack.join(", ")}`);
  }
  if (profile?.careerDirection) {
    context.push(`职业方向: ${profile.careerDirection}`);
  }
  if (profile?.learningGoals) {
    context.push(`学习目标: ${profile.learningGoals}`);
  }
  if (settings.petSettings.petName) {
    context.push(`宠物名称: ${settings.petSettings.petName}`);
  }

  return context.length > 0 ? context.join("\n") : "用户尚未设置个人信息";
}
