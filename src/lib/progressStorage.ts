import type { ProgressMap, TaskStatus } from "../types";
import { defaultProgressMap } from "../data/roadmap";

export const PROGRESS_STORAGE_KEY = "roadmap-aiml-progress-v1";

function rank(s: TaskStatus): number {
  switch (s) {
    case "skipped":
      return 0;
    case "pending":
      return 1;
    case "in_progress":
      return 2;
    case "done":
      return 3;
    default:
      return 1;
  }
}

export function mergeProgress(a: ProgressMap, b: ProgressMap): ProgressMap {
  const ids = new Set([...Object.keys(a), ...Object.keys(b)]);
  const out: ProgressMap = {};
  for (const id of ids) {
    const sa = a[id] ?? "pending";
    const sb = b[id] ?? "pending";
    out[id] = rank(sa) >= rank(sb) ? sa : sb;
  }
  return out;
}

export function loadLocalProgress(): ProgressMap | null {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed;
  } catch {
    return null;
  }
}

export function saveLocalProgress(m: ProgressMap): void {
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(m));
}

export function getInitialProgress(): ProgressMap {
  return loadLocalProgress() ?? defaultProgressMap();
}

export function exportProgressJson(m: ProgressMap): string {
  return JSON.stringify(m, null, 2);
}

export function importProgressJson(raw: string): ProgressMap {
  const parsed = JSON.parse(raw) as ProgressMap;
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error("JSON invalide");
  }
  return parsed;
}
