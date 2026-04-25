import { useMemoryStore } from "../store/memoryStore";
import type { MemoryEntry, MemoryDimension, MemorySearchResult } from "../types/memory";
import { v4 as uuidv4 } from "uuid";

export async function addMemory(
  dimension: MemoryDimension,
  content: string,
  summary: string,
  tags: string[] = [],
  importance: MemoryEntry["importance"] = "medium"
): Promise<string> {
  const id = uuidv4();
  useMemoryStore.getState().addMemory({
    dimension,
    content,
    summary,
    tags,
    importance,
    isPinned: false,
    metadata: {},
  });
  return id;
}

export async function searchRelatedMemories(
  query: string,
  dimension?: MemoryDimension
): Promise<MemorySearchResult[]> {
  const results = useMemoryStore.getState().searchMemories(query);

  if (dimension) {
    return results.filter((r) => r.entry.dimension === dimension);
  }

  return results;
}

export async function getBugMemories(errorType: string): Promise<MemoryEntry[]> {
  const memories = useMemoryStore.getState().getMemoriesByDimension("bug_memory");
  const lowerQuery = errorType.toLowerCase();

  return memories.filter(
    (m) =>
      m.content.toLowerCase().includes(lowerQuery) ||
      m.tags.some((t) => t.toLowerCase().includes(lowerQuery))
  );
}

export async function saveBugMemory(
  errorType: string,
  solution: string,
  context: string
): Promise<void> {
  await addMemory(
    "bug_memory",
    `Error: ${errorType}\n\nContext: ${context}\n\nSolution: ${solution}`,
    `Bug fix: ${errorType.substring(0, 50)}...`,
    [errorType, "bug", "solution"],
    "high"
  );
}

export async function savePerceptionMemory(
  summary: string,
  keyInfo: { label: string; value: string }[],
  sceneType: string
): Promise<void> {
  await addMemory(
    "perception_record",
    `Scene: ${sceneType}\n\nSummary: ${summary}\n\nKey Info: ${JSON.stringify(keyInfo)}`,
    summary,
    [sceneType, "perception"],
    "medium"
  );
}

export function getMemoryStats() {
  const memories = useMemoryStore.getState().memories;
  const dimensionCounts: Record<MemoryDimension, number> = {
    user_profile: 0,
    project_context: 0,
    bug_memory: 0,
    code_snippet: 0,
    dialogue: 0,
    work_rhythm: 0,
    perception_record: 0,
  };

  memories.forEach((m) => {
    dimensionCounts[m.dimension]++;
  });

  return {
    totalCount: memories.length,
    dimensionCounts,
    recentMemories: useMemoryStore.getState().getRecentMemories(10),
  };
}

export function exportMemoriesAsJson(): string {
  const { memories, userProfile } = useMemoryStore.getState();
  return JSON.stringify({ memories, userProfile }, null, 2);
}

export function importMemoriesFromJson(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    if (Array.isArray(data.memories)) {
      data.memories.forEach((m: MemoryEntry) => {
        useMemoryStore.getState().addMemory({
          dimension: m.dimension,
          content: m.content,
          summary: m.summary,
          tags: m.tags,
          importance: m.importance,
          isPinned: m.isPinned,
          metadata: m.metadata,
        });
      });
    }
    if (data.userProfile) {
      useMemoryStore.getState().setUserProfile(data.userProfile);
    }
    return true;
  } catch {
    return false;
  }
}
