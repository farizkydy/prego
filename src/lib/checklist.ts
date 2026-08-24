export interface ActionItem {
  id: string;
  category: 'nutrition' | 'supplement' | 'prenatal' | 'safety' | 'preparation';
  title: string;
  detail: string;
}

export type CompletionMap = Record<string, string>; // actionId -> completedAt ISO

export function toggleAction(week: number, completions: Record<number, CompletionMap>, actionId: string, now: Date = new Date()): Record<number, CompletionMap> {
  const weekMap = { ...(completions[week] ?? {}) };
  if (weekMap[actionId]) {
    delete weekMap[actionId];
  } else {
    weekMap[actionId] = now.toISOString();
  }
  const next = { ...completions, [week]: weekMap };
  if (Object.keys(weekMap).length === 0) delete next[week];
  return next;
}

export function weekProgress(completions: CompletionMap | undefined, actions: ActionItem[]): { done: number; total: number; ratio: number } {
  const total = actions.length;
  const done = actions.filter((a) => completions?.[a.id]).length;
  return { done, total, ratio: total === 0 ? 0 : done / total };
}

export function historyWeeks(completions: Record<number, CompletionMap>, currentWeek: number): number[] {
  return Object.keys(completions)
    .map(Number)
    .filter((w) => w < currentWeek && Object.keys(completions[w] ?? {}).length > 0)
    .sort((a, b) => b - a);
}
