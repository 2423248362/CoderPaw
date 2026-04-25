export type MemoryDimension =
  | "user_profile"
  | "project_context"
  | "bug_memory"
  | "code_snippet"
  | "dialogue"
  | "work_rhythm"
  | "perception_record";

export interface MemoryEntry {
  id: string;
  dimension: MemoryDimension;
  content: string;
  summary: string;
  tags: string[];
  importance: "low" | "medium" | "high" | "critical";
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  lastAccessedAt: string;
  accessCount: number;
  metadata: Record<string, unknown>;
}

export interface UserProfile {
  id: string;
  techStack: string[];
  careerDirection: string;
  learningGoals: string;
  workPreferences: string[];
  interactionStyle: "formal" | "casual" | "mixed";
  activeHours: { start: string; end: string };
  createdAt: string;
  updatedAt: string;
}

export interface MemorySearchResult {
  entry: MemoryEntry;
  score: number;
  highlight?: string;
}

export interface MemoryStats {
  totalCount: number;
  dimensionCounts: Record<MemoryDimension, number>;
  recentMemories: MemoryEntry[];
  topAccessed: MemoryEntry[];
}
