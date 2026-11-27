import type { Attempt, OptionIndex, Section } from '../types';

const KEYS = {
  attempts: 'belt-sim.attempts.v1',
  inProgress: 'belt-sim.inProgress.v1',
  settings: 'belt-sim.settings.v1',
} as const;

export interface Settings {
  /** Maximum number of times each listening audio may be played (1-5). */
  maxAudioPlays: number;
  /** Multiplier applied on top of each script's own rate (0.8 - 1.2). */
  speechRateMultiplier: number;
}

export const DEFAULT_SETTINGS: Settings = {
  maxAudioPlays: 2,
  speechRateMultiplier: 1,
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be full or unavailable (private mode); the app keeps working in memory.
  }
}

export function loadSettings(): Settings {
  return { ...DEFAULT_SETTINGS, ...read<Partial<Settings>>(KEYS.settings, {}) };
}

export function saveSettings(settings: Settings): void {
  write(KEYS.settings, settings);
}

export function loadAttempts(): Attempt[] {
  const list = read<Attempt[]>(KEYS.attempts, []);
  return Array.isArray(list) ? list : [];
}

export function saveAttempt(attempt: Attempt): Attempt[] {
  const list = loadAttempts().filter((a) => a.id !== attempt.id);
  list.push(attempt);
  list.sort((a, b) => a.createdAt - b.createdAt);
  write(KEYS.attempts, list);
  return list;
}

export function deleteAttempt(id: string): Attempt[] {
  const list = loadAttempts().filter((a) => a.id !== id);
  write(KEYS.attempts, list);
  return list;
}

export function clearAllData(): void {
  try {
    localStorage.removeItem(KEYS.attempts);
    localStorage.removeItem(KEYS.inProgress);
  } catch {
    // ignore
  }
}

export function loadInProgress(): Attempt | null {
  return read<Attempt | null>(KEYS.inProgress, null);
}

export function saveInProgress(attempt: Attempt | null): void {
  if (attempt === null) {
    try {
      localStorage.removeItem(KEYS.inProgress);
    } catch {
      // ignore
    }
    return;
  }
  write(KEYS.inProgress, attempt);
}

/* ------------------------------------------------------------------ */
/* Mistake tracking                                                     */
/* ------------------------------------------------------------------ */

export interface MistakeRecord {
  questionId: string;
  section: Section;
  timesWrong: number;
  timesRight: number;
  lastSeenAt: number;
  /** True when the most recent answer to this question was wrong. */
  currentlyWrong: boolean;
}

/**
 * Derives the per-question history from completed attempts. A question counts as a
 * current mistake when the last time it was answered the answer was incorrect.
 */
export function deriveMistakes(attempts: Attempt[]): MistakeRecord[] {
  const records = new Map<string, MistakeRecord>();
  const ordered = [...attempts].filter((a) => a.completedAt).sort((a, b) => a.createdAt - b.createdAt);
  for (const attempt of ordered) {
    for (const run of attempt.sections) {
      for (const pq of run.questions) {
        const selected: OptionIndex | undefined = run.responses[pq.questionId];
        if (selected === undefined) continue; // unanswered items are not mistakes
        const isCorrect = selected === pq.answer;
        const existing = records.get(pq.questionId) ?? {
          questionId: pq.questionId,
          section: pq.section,
          timesWrong: 0,
          timesRight: 0,
          lastSeenAt: 0,
          currentlyWrong: false,
        };
        if (isCorrect) existing.timesRight += 1;
        else existing.timesWrong += 1;
        existing.lastSeenAt = attempt.completedAt ?? attempt.createdAt;
        existing.currentlyWrong = !isCorrect;
        records.set(pq.questionId, existing);
      }
    }
  }
  return [...records.values()];
}

/** Every question id that has ever been presented in a completed attempt. */
export function seenQuestionIds(attempts: Attempt[]): Set<string> {
  const ids = new Set<string>();
  for (const a of attempts) {
    for (const run of a.sections) for (const pq of run.questions) ids.add(pq.questionId);
  }
  return ids;
}
