import { describe, expect, it } from 'vitest';
import { getQuestion, listeningScripts, readingPassages } from '../src/data';
import { seededRng } from '../src/lib/random';
import {
  buildAttemptFromQuestions,
  buildExamAttempt,
  buildPracticeAttempt,
  presentQuestion,
  selectGroups,
} from '../src/lib/selection';
import type { Attempt } from '../src/types';

const settings = { maxAudioPlays: 2 };

function allIds(attempt: Attempt): string[] {
  return attempt.sections.flatMap((s) => s.questions.map((q) => q.questionId));
}

describe('exam selection', () => {
  it('builds a 100-question exam with 50/20/30 and no duplicates', () => {
    const attempt = buildExamAttempt([], settings, seededRng(1));
    expect(attempt.sections.map((s) => s.questions.length)).toEqual([50, 20, 30]);
    const ids = allIds(attempt);
    expect(new Set(ids).size).toBe(100);
    for (const s of attempt.sections) expect(s.timeLimitSeconds).toBe(1200);
  });

  it('keeps whole passages and scripts together', () => {
    const attempt = buildExamAttempt([], settings, seededRng(7));
    for (const run of attempt.sections.slice(1)) {
      const groups = new Map<string, number>();
      for (const q of run.questions) groups.set(q.groupId!, (groups.get(q.groupId!) ?? 0) + 1);
      for (const [groupId, count] of groups) {
        const source =
          run.section === 'reading'
            ? readingPassages.find((p) => p.id === groupId)
            : listeningScripts.find((s) => s.id === groupId);
        expect(source, groupId).toBeDefined();
        expect(count, `${groupId} is partial`).toBe(source!.questions.length);
      }
    }
  });

  it('weights the language section towards B2-C2', () => {
    const attempt = buildExamAttempt([], settings, seededRng(3));
    const levels = attempt.sections[0].questions.map((q) => getQuestion(q.questionId)!.level);
    const advanced = levels.filter((l) => ['B2', 'B2+', 'C1', 'C2'].includes(l)).length;
    expect(advanced).toBeGreaterThanOrEqual(30);
    expect(levels.filter((l) => l === 'A1' || l === 'A2').length).toBeGreaterThan(0);
  });

  it('selects mostly different questions for a second attempt', () => {
    const first = buildExamAttempt([], settings, seededRng(11));
    const completedFirst: Attempt = { ...first, completedAt: Date.now() };
    const second = buildExamAttempt([completedFirst], settings, seededRng(12));
    const firstIds = new Set(allIds(first));
    const overlap = allIds(second).filter((id) => firstIds.has(id)).length;
    // Language has 160 items for 50 slots, so the second exam should reuse none of them.
    const langOverlap = second.sections[0].questions.filter((q) => firstIds.has(q.questionId)).length;
    expect(langOverlap).toBe(0);
    expect(overlap).toBeLessThan(25);
  });

  it('shuffles options while preserving the correct answer text', () => {
    const rng = seededRng(5);
    let moved = 0;
    for (const p of readingPassages.flatMap((x) => x.questions).slice(0, 40)) {
      const presented = presentQuestion(p, rng);
      expect(presented.options[presented.answer]).toBe(p.options[p.answer]);
      expect([...presented.options].sort()).toEqual([...p.options].sort());
      if (presented.answer !== p.answer) moved += 1;
    }
    expect(moved).toBeGreaterThan(10);
  });

  it('never shuffles labelled error-identification items', () => {
    const q = getQuestion('lk-145')!;
    expect(q.shuffleOptions).toBe(false);
    const presented = presentQuestion(q, seededRng(9));
    expect(presented.options).toEqual(q.options);
    expect(presented.answer).toBe(q.answer);
  });

  it('finds exact group combinations for the exam targets', () => {
    for (let seed = 0; seed < 20; seed++) {
      const reading = selectGroups(readingPassages, 20, { rng: seededRng(seed), allowPartial: false });
      expect(reading.reduce((a, g) => a + g.questions.length, 0)).toBe(20);
      const listening = selectGroups(listeningScripts, 30, { rng: seededRng(seed), allowPartial: false });
      expect(listening.reduce((a, g) => a + g.questions.length, 0)).toBe(30);
    }
  });
});

describe('practice and mistake attempts', () => {
  it('builds an untimed practice set filtered by level', () => {
    const attempt = buildPracticeAttempt(
      { section: 'language', levels: ['C1', 'C2'], count: 10 },
      settings,
      seededRng(2),
    );
    expect(attempt.mode).toBe('practice');
    expect(attempt.sections).toHaveLength(1);
    expect(attempt.sections[0].timeLimitSeconds).toBe(0);
    expect(attempt.sections[0].questions).toHaveLength(10);
    for (const q of attempt.sections[0].questions) {
      expect(['C1', 'C2']).toContain(getQuestion(q.questionId)!.level);
    }
  });

  it('groups explicit questions by section for mistake review', () => {
    const qs = [getQuestion('lk-001')!, readingPassages[0].questions[0], listeningScripts[0].questions[0]];
    const attempt = buildAttemptFromQuestions(qs, 'mistakes', settings, seededRng(4));
    expect(attempt.sections.map((s) => s.section)).toEqual(['language', 'reading', 'listening']);
    expect(attempt.sections[1].questions[0].groupId).toBe(readingPassages[0].id);
  });
});
