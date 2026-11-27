import {
  languageQuestions,
  listeningScripts,
  readingPassages,
} from '../data';
import {
  CEFR_LEVELS,
  EXAM_QUESTION_COUNTS,
  EXAM_SECTION_SECONDS,
  type Attempt,
  type CEFRLevel,
  type Mode,
  type OptionIndex,
  type PresentedQuestion,
  type Question,
  type Section,
  type SectionRun,
} from '../types';
import { shuffle, uid, type Rng } from './random';

/** Target distribution of CEFR levels for the 50 Language Knowledge items of a full exam. */
export const EXAM_LANGUAGE_LEVEL_TARGETS: Record<CEFRLevel, number> = {
  A1: 2,
  A2: 3,
  B1: 5,
  'B1+': 5,
  B2: 10,
  'B2+': 10,
  C1: 10,
  C2: 5,
};

/** Bias that makes advanced passages/scripts more likely to be picked for a full exam. */
const LEVEL_BIAS: Record<CEFRLevel, number> = {
  A1: 0,
  A2: 0.05,
  B1: 0.12,
  'B1+': 0.18,
  B2: 0.3,
  'B2+': 0.35,
  C1: 0.4,
  C2: 0.4,
};

export function levelRank(level: CEFRLevel): number {
  return CEFR_LEVELS.indexOf(level);
}

/**
 * Presents a question for an attempt: shuffles the options (unless the question forbids it)
 * and recomputes the index of the correct answer.
 */
export function presentQuestion(q: Question, rng: Rng = Math.random): PresentedQuestion {
  if (q.shuffleOptions === false) {
    return {
      questionId: q.id,
      section: q.section,
      groupId: q.groupId,
      options: [...q.options] as [string, string, string, string],
      answer: q.answer,
    };
  }
  const order = shuffle([0, 1, 2, 3] as OptionIndex[], rng);
  const options = order.map((i) => q.options[i]) as [string, string, string, string];
  const answer = order.indexOf(q.answer) as OptionIndex;
  return { questionId: q.id, section: q.section, groupId: q.groupId, options, answer };
}

/** Picks `n` items from `pool`, preferring items whose id is not in `avoid`. */
export function pickPreferring<T extends { id: string }>(
  pool: readonly T[],
  n: number,
  avoid: ReadonlySet<string>,
  rng: Rng,
): T[] {
  const shuffled = shuffle(pool, rng);
  const fresh = shuffled.filter((x) => !avoid.has(x.id));
  const used = shuffled.filter((x) => avoid.has(x.id));
  return [...fresh, ...used].slice(0, Math.min(n, pool.length));
}

export interface LanguageSelectionOptions {
  levels?: CEFRLevel[];
  avoid?: ReadonlySet<string>;
  rng?: Rng;
  /** When true (full exam), follow EXAM_LANGUAGE_LEVEL_TARGETS scaled to `count`. */
  weighted?: boolean;
  pool?: Question[];
}

export function selectLanguageQuestions(count: number, opts: LanguageSelectionOptions = {}): Question[] {
  const rng = opts.rng ?? Math.random;
  const avoid = opts.avoid ?? new Set<string>();
  const basePool = opts.pool ?? languageQuestions;
  const pool = opts.levels && opts.levels.length > 0 ? basePool.filter((q) => opts.levels!.includes(q.level)) : basePool;

  if (!opts.weighted) {
    return pickPreferring(pool, count, avoid, rng);
  }

  // Weighted selection: scale the exam targets to the requested count.
  const totalTarget = Object.values(EXAM_LANGUAGE_LEVEL_TARGETS).reduce((a, b) => a + b, 0);
  const chosen: Question[] = [];
  const chosenIds = new Set<string>();
  for (const level of CEFR_LEVELS) {
    const target = Math.round((EXAM_LANGUAGE_LEVEL_TARGETS[level] / totalTarget) * count);
    const levelPool = pool.filter((q) => q.level === level);
    for (const q of pickPreferring(levelPool, target, avoid, rng)) {
      chosen.push(q);
      chosenIds.add(q.id);
    }
  }
  // Backfill or trim to hit the exact count.
  if (chosen.length < count) {
    const rest = pool.filter((q) => !chosenIds.has(q.id));
    for (const q of pickPreferring(rest, count - chosen.length, avoid, rng)) chosen.push(q);
  }
  return chosen.slice(0, count);
}

export interface GroupLike {
  id: string;
  level: CEFRLevel;
  questions: Question[];
}

export interface GroupSelection<G extends GroupLike> {
  group: G;
  /** Questions of the group included in the attempt (normally all of them). */
  questions: Question[];
}

export interface GroupSelectionOptions {
  levels?: CEFRLevel[];
  /** Group ids to avoid when possible. */
  avoid?: ReadonlySet<string>;
  rng?: Rng;
  /** Bias towards advanced levels (full exam). */
  weighted?: boolean;
  /** Allow trimming the last group so the total matches exactly. Defaults to true. */
  allowPartial?: boolean;
}

/**
 * Selects whole passages/scripts whose question counts add up to exactly `target`.
 * Tries many random orders; falls back to trimming the last group when no exact combination exists.
 */
export function selectGroups<G extends GroupLike>(
  groups: readonly G[],
  target: number,
  opts: GroupSelectionOptions = {},
): GroupSelection<G>[] {
  const rng = opts.rng ?? Math.random;
  const avoid = opts.avoid ?? new Set<string>();
  const allowPartial = opts.allowPartial ?? true;
  const pool = opts.levels && opts.levels.length > 0 ? groups.filter((g) => opts.levels!.includes(g.level)) : [...groups];
  if (pool.length === 0 || target <= 0) return [];

  const order = (): G[] => {
    const keyed = pool.map((g) => ({
      g,
      key: rng() + (opts.weighted ? LEVEL_BIAS[g.level] : 0) + (avoid.has(g.id) ? -1 : 0),
    }));
    keyed.sort((a, b) => b.key - a.key);
    return keyed.map((k) => k.g);
  };

  let best: G[] = [];
  let bestSum = -1;
  for (let attempt = 0; attempt < 300; attempt++) {
    const ordered = order();
    const picked: G[] = [];
    let sum = 0;
    for (const g of ordered) {
      if (sum + g.questions.length <= target) {
        picked.push(g);
        sum += g.questions.length;
        if (sum === target) break;
      }
    }
    if (sum === target) {
      return picked.map((g) => ({ group: g, questions: [...g.questions] }));
    }
    if (sum > bestSum) {
      best = picked;
      bestSum = sum;
    }
  }

  // No exact combination found: fill with a partial group if allowed.
  const result: GroupSelection<G>[] = best.map((g) => ({ group: g, questions: [...g.questions] }));
  if (allowPartial && bestSum < target) {
    const remaining = target - bestSum;
    const usedIds = new Set(best.map((g) => g.id));
    const candidates = shuffle(pool.filter((g) => !usedIds.has(g.id)), rng);
    const extra = candidates.find((g) => g.questions.length >= remaining) ?? candidates[0];
    if (extra) {
      result.push({ group: extra, questions: shuffle(extra.questions, rng).slice(0, remaining) });
    }
  }
  return result;
}

function sortGroupsByLevel<G extends GroupLike>(selections: GroupSelection<G>[]): GroupSelection<G>[] {
  return [...selections].sort((a, b) => levelRank(a.group.level) - levelRank(b.group.level));
}

function toSectionRun(
  section: Section,
  questions: Question[],
  timeLimitSeconds: number,
  rng: Rng,
): SectionRun {
  return {
    section,
    questions: questions.map((q) => presentQuestion(q, rng)),
    responses: {},
    timeLimitSeconds,
    playsUsed: {},
  };
}

/** Collects the question ids and group ids used in the most recent exam attempts. */
export function recentlyUsedIds(history: Attempt[], lastN = 2): { questions: Set<string>; groups: Set<string> } {
  const questions = new Set<string>();
  const groups = new Set<string>();
  const recent = [...history]
    .filter((a) => a.mode === 'exam')
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, lastN);
  for (const attempt of recent) {
    for (const run of attempt.sections) {
      for (const pq of run.questions) {
        questions.add(pq.questionId);
        if (pq.groupId) groups.add(pq.groupId);
      }
    }
  }
  return { questions, groups };
}

export interface AttemptSettings {
  maxAudioPlays: number;
}

/** Builds a full 100-question exam simulation with a fresh question selection. */
export function buildExamAttempt(history: Attempt[], settings: AttemptSettings, rng: Rng = Math.random): Attempt {
  const used = recentlyUsedIds(history);

  const language = selectLanguageQuestions(EXAM_QUESTION_COUNTS.language, {
    avoid: used.questions,
    rng,
    weighted: true,
  }).sort((a, b) => levelRank(a.level) - levelRank(b.level) + (rng() - 0.5) * 0.9);

  const reading = sortGroupsByLevel(
    selectGroups(readingPassages, EXAM_QUESTION_COUNTS.reading, { avoid: used.groups, rng, weighted: true }),
  ).flatMap((s) => s.questions);

  const listening = sortGroupsByLevel(
    selectGroups(listeningScripts, EXAM_QUESTION_COUNTS.listening, { avoid: used.groups, rng, weighted: true }),
  ).flatMap((s) => s.questions);

  return {
    id: uid(),
    mode: 'exam',
    createdAt: Date.now(),
    sections: [
      toSectionRun('language', language, EXAM_SECTION_SECONDS.language, rng),
      toSectionRun('reading', reading, EXAM_SECTION_SECONDS.reading, rng),
      toSectionRun('listening', listening, EXAM_SECTION_SECONDS.listening, rng),
    ],
    settings: { maxAudioPlays: settings.maxAudioPlays },
  };
}

export interface PracticeConfig {
  section: Section;
  levels: CEFRLevel[];
  count: number;
  /** Question ids (language) or group ids (reading/listening) to avoid when possible. */
  avoid?: ReadonlySet<string>;
}

/** Builds an untimed practice attempt for one section. */
export function buildPracticeAttempt(
  config: PracticeConfig,
  settings: AttemptSettings,
  rng: Rng = Math.random,
): Attempt {
  const avoid = config.avoid ?? new Set<string>();
  let questions: Question[];
  if (config.section === 'language') {
    questions = selectLanguageQuestions(config.count, { levels: config.levels, avoid, rng });
  } else {
    const groups: GroupLike[] = config.section === 'reading' ? readingPassages : listeningScripts;
    questions = sortGroupsByLevel(
      selectGroups(groups, config.count, { levels: config.levels, avoid, rng }),
    ).flatMap((s) => s.questions);
  }
  return {
    id: uid(),
    mode: 'practice',
    createdAt: Date.now(),
    sections: [toSectionRun(config.section, questions, 0, rng)],
    settings: { maxAudioPlays: settings.maxAudioPlays },
  };
}

/** Builds an attempt from an explicit list of questions (used by Mistake Review). */
export function buildAttemptFromQuestions(
  questions: Question[],
  mode: Mode,
  settings: AttemptSettings,
  rng: Rng = Math.random,
): Attempt {
  const bySection: Record<Section, Question[]> = { language: [], reading: [], listening: [] };
  for (const q of questions) bySection[q.section].push(q);
  const sections: SectionRun[] = [];
  for (const section of ['language', 'reading', 'listening'] as Section[]) {
    const qs = bySection[section];
    if (qs.length === 0) continue;
    // Keep questions of the same passage/script together so the stimulus is shared.
    const ordered = [...qs].sort((a, b) => (a.groupId ?? '').localeCompare(b.groupId ?? ''));
    sections.push(toSectionRun(section, ordered, 0, rng));
  }
  return {
    id: uid(),
    mode,
    createdAt: Date.now(),
    sections,
    settings: { maxAudioPlays: settings.maxAudioPlays },
  };
}
