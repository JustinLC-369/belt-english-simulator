import { describe, expect, it } from 'vitest';
import { seededRng } from '../src/lib/random';
import { computeResult, estimateLevel } from '../src/lib/scoring';
import { buildExamAttempt } from '../src/lib/selection';
import { deriveMistakes } from '../src/lib/storage';
import type { Attempt, LevelScore, OptionIndex } from '../src/types';

const settings = { maxAudioPlays: 2 };

function answerAll(attempt: Attempt, correctEvery: number): Attempt {
  const start = Date.now() - 10 * 60 * 1000;
  let i = 0;
  return {
    ...attempt,
    completedAt: Date.now(),
    sections: attempt.sections.map((run) => {
      const responses: Record<string, OptionIndex | undefined> = {};
      for (const q of run.questions) {
        if (i % 10 === 9) {
          responses[q.questionId] = undefined; // leave 10% unanswered
        } else if (i % correctEvery === 0) {
          responses[q.questionId] = ((q.answer + 1) % 4) as OptionIndex; // wrong
        } else {
          responses[q.questionId] = q.answer;
        }
        i += 1;
      }
      return { ...run, responses, startedAt: start, finishedAt: start + 7 * 60 * 1000 };
    }),
  };
}

describe('scoring', () => {
  it('counts correct, incorrect and unanswered answers per section', () => {
    const attempt = answerAll(buildExamAttempt([], settings, seededRng(21)), 4);
    const result = computeResult(attempt);
    expect(result.totalQuestions).toBe(100);
    expect(result.totalCorrect + result.totalIncorrect + result.totalUnanswered).toBe(100);
    expect(result.totalUnanswered).toBe(10);
    expect(result.sections.map((s) => s.total)).toEqual([50, 20, 30]);
    for (const s of result.sections) {
      expect(s.correct + s.incorrect + s.unanswered).toBe(s.total);
      expect(s.timeSpentSeconds).toBe(7 * 60);
    }
    expect(result.overallPercent).toBe(result.totalCorrect);
  });

  it('produces topic analysis and recommendations', () => {
    const attempt = answerAll(buildExamAttempt([], settings, seededRng(22)), 2);
    const result = computeResult(attempt);
    expect(result.topics.length).toBeGreaterThan(5);
    expect(result.weaknesses.length).toBeGreaterThan(0);
    expect(result.recommendations.length).toBeGreaterThan(0);
    expect(result.recommendations.some((r) => r.startsWith('Time management'))).toBe(true);
  });

  it('maps accuracy to an orientative CEFR estimate', () => {
    const none: LevelScore[] = [];
    expect(estimateLevel(10, none)).toBe('A1');
    expect(estimateLevel(35, none)).toBe('A2');
    expect(estimateLevel(50, none)).toBe('B1');
    expect(estimateLevel(60, none)).toBe('B1+');
    expect(estimateLevel(70, none)).toBe('B2');
    expect(estimateLevel(80, none)).toBe('B2+');
    expect(estimateLevel(90, none)).toBe('C1');
    expect(estimateLevel(97, none)).toBe('C2');
  });

  it('caps the estimate when advanced items are mostly wrong', () => {
    const levels: LevelScore[] = [
      { level: 'C1', total: 10, correct: 3, percent: 30 },
      { level: 'C2', total: 5, correct: 1, percent: 20 },
    ];
    expect(estimateLevel(90, levels)).toBe('B2+');
  });

  it('derives current mistakes from completed attempts', () => {
    const attempt = answerAll(buildExamAttempt([], settings, seededRng(23)), 3);
    const mistakes = deriveMistakes([attempt]);
    const wrong = mistakes.filter((m) => m.currentlyWrong);
    const result = computeResult(attempt);
    expect(wrong.length).toBe(result.totalIncorrect);
    // Answering a mistake correctly later clears it.
    const first = wrong[0];
    const fix: Attempt = {
      ...attempt,
      id: 'fix',
      mode: 'practice',
      createdAt: attempt.createdAt + 1000,
      completedAt: attempt.createdAt + 2000,
      sections: attempt.sections.map((run) => ({
        ...run,
        responses: Object.fromEntries(
          run.questions
            .filter((q) => q.questionId === first.questionId)
            .map((q) => [q.questionId, q.answer]),
        ),
      })),
    };
    const after = deriveMistakes([attempt, fix]);
    expect(after.find((m) => m.questionId === first.questionId)?.currentlyWrong).toBe(false);
  });
});
