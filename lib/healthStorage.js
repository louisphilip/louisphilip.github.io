/**
 * Parses a JSON string expected to be a plain key/value object.
 * Returns a shallow merge over `fallback` when valid, or `fallback` on invalid/non-object input.
 */
export function parseStoredRecord(raw, fallback = {}) {
  if (typeof raw !== "string" || !raw.trim()) return { ...fallback };
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ...fallback };
    }
    return { ...fallback, ...parsed };
  } catch {
    return { ...fallback };
  }
}

/**
 * Counts how many active tasks in `tasks` are marked truthy in `completedTasks`.
 * Ignores stale keys from previously removed/renamed tasks.
 */
export function countCompletedTasks(completedTasks, tasks) {
  if (!completedTasks || typeof completedTasks !== "object" || !Array.isArray(tasks)) {
    return 0;
  }
  return tasks.filter((task) => Boolean(completedTasks[task.id])).length;
}

export function calculateProgressPercent(completedCount, totalCount) {
  if (!totalCount || totalCount <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((completedCount / totalCount) * 100)));
}
