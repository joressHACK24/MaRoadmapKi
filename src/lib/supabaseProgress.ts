import type { SupabaseClient } from "@supabase/supabase-js";
import type { ProgressMap } from "../types";
import { collectAllTaskIds } from "../data/roadmap";

export async function upsertAllTaskProgress(
  client: SupabaseClient,
  userId: string,
  map: ProgressMap,
): Promise<void> {
  const rows = collectAllTaskIds().map((task_id) => ({
    user_id: userId,
    task_id,
    status: map[task_id] ?? "pending",
    updated_at: new Date().toISOString(),
  }));
  const chunkSize = 80;
  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    const { error } = await client.from("task_progress").upsert(chunk);
    if (error) throw error;
  }
}
