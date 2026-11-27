import { describe, expect, it } from 'vitest';
import {
  allQuestions,
  languageQuestions,
  listeningQuestions,
  listeningScripts,
  readingPassages,
  readingQuestions,
} from '../src/data';
import {
  CEFR_LEVELS,
  LANGUAGE_TOPICS,
  LISTENING_SKILLS,
  READING_SKILLS,
  type Question,
} from '../src/types';

function answerDistribution(questions: Question[]): number[] {
  const counts = [0, 0, 0, 0];
  for (const q of questions) counts[q.answer] += 1;
  return counts.map((c) => c / questions.length);
}

describe('question bank integrity', () => {
  it('has at least 300 questions distributed across the three sections', () => {
    expect(allQuestions.length).toBeGreaterThanOrEqual(300);
    expect(languageQuestions.length).toBeGreaterThanOrEqual(150);
    expect(readingQuestions.length).toBeGreaterThanOrEqual(60);
    expect(listeningQuestions.length).toBeGreaterThanOrEqual(90);
  });

  it('has globally unique ids and prompts', () => {
    const ids = new Set(allQuestions.map((q) => q.id));
    expect(ids.size).toBe(allQuestions.length);
    const prompts = new Map<string, string>();
    for (const q of allQuestions) {
      const key = `${q.groupId ?? ''}|${q.prompt.trim().toLowerCase()}`;
      expect(prompts.has(key), `duplicate prompt ${q.id} / ${prompts.get(key)}`).toBe(false);
      prompts.set(key, q.id);
    }
  });

  it('every question has four distinct options and a valid answer index', () => {
    for (const q of allQuestions) {
      expect(q.options.length, q.id).toBe(4);
      const distinct = new Set(q.options.map((o) => o.trim().toLowerCase()));
      expect(distinct.size, `${q.id} has duplicate options`).toBe(4);
      expect([0, 1, 2, 3], q.id).toContain(q.answer);
      for (const o of q.options) expect(o.trim().length, `${q.id} empty option`).toBeGreaterThan(0);
      expect(q.explanation.trim().length, `${q.id} missing explanation`).toBeGreaterThan(20);
      expect(CEFR_LEVELS, `${q.id} bad level ${q.level}`).toContain(q.level);
    }
  });

  it('uses only the declared topics and skills', () => {
    for (const q of languageQuestions) {
      expect(q.section).toBe('language');
      expect(LANGUAGE_TOPICS as readonly string[], `${q.id} topic ${q.topic}`).toContain(q.topic);
      expect(q.format, `${q.id} missing format`).toBeDefined();
      if (q.format === 'error-identification') expect(q.shuffleOptions, `${q.id} must not shuffle`).toBe(false);
      if (q.format === 'sentence-completion') expect(q.prompt, `${q.id} missing blank`).toContain('____');
    }
    for (const q of readingQuestions) {
      expect(q.section).toBe('reading');
      expect(READING_SKILLS as readonly string[], `${q.id} skill ${q.topic}`).toContain(q.topic);
    }
    for (const q of listeningQuestions) {
      expect(q.section).toBe('listening');
      expect(LISTENING_SKILLS as readonly string[], `${q.id} skill ${q.topic}`).toContain(q.topic);
    }
  });

  it('covers every CEFR level with an emphasis on B2-C2', () => {
    const counts = new Map<string, number>();
    for (const q of allQuestions) counts.set(q.level, (counts.get(q.level) ?? 0) + 1);
    for (const level of CEFR_LEVELS) expect(counts.get(level) ?? 0, level).toBeGreaterThan(0);
    const advanced = ['B2', 'B2+', 'C1', 'C2'].reduce((a, l) => a + (counts.get(l) ?? 0), 0);
    expect(advanced / allQuestions.length).toBeGreaterThan(0.5);
  });

  it('does not have a predictable correct-answer position', () => {
    for (const set of [languageQuestions, readingQuestions, listeningQuestions]) {
      for (const share of answerDistribution(set)) {
        expect(share).toBeGreaterThan(0.17);
        expect(share).toBeLessThan(0.33);
      }
    }
  });

  it('backs every reading question with its passage', () => {
    const passageIds = new Set(readingPassages.map((p) => p.id));
    expect(passageIds.size).toBe(readingPassages.length);
    expect(readingPassages.length).toBeGreaterThanOrEqual(12);
    for (const p of readingPassages) {
      expect(p.paragraphs.length, p.id).toBeGreaterThan(0);
      const words = p.paragraphs.join(' ').split(/\s+/).length;
      expect(words, `${p.id} too short`).toBeGreaterThan(80);
      expect(p.questions.length, p.id).toBeGreaterThanOrEqual(3);
      expect(p.questions.length, p.id).toBeLessThanOrEqual(6);
      for (const q of p.questions) {
        expect(q.groupId, q.id).toBe(p.id);
        expect(q.id.startsWith(`${p.id}-`), q.id).toBe(true);
      }
    }
  });

  it('backs every listening question with its script', () => {
    const scriptIds = new Set(listeningScripts.map((s) => s.id));
    expect(scriptIds.size).toBe(listeningScripts.length);
    expect(listeningScripts.length).toBeGreaterThanOrEqual(28);
    const voiceUse = new Map<string, number>();
    for (const s of listeningScripts) {
      expect(s.lines.length, s.id).toBeGreaterThanOrEqual(2);
      expect(s.context.trim().length, s.id).toBeGreaterThan(10);
      expect(s.rate, s.id).toBeGreaterThanOrEqual(0.85);
      expect(s.rate, s.id).toBeLessThanOrEqual(1.15);
      const speakerVoice = new Map<string, string>();
      for (const line of s.lines) {
        expect(['us-male', 'us-female', 'uk-male', 'uk-female'], `${s.id} voice`).toContain(line.voice);
        expect(line.text.trim().length, `${s.id} empty line`).toBeGreaterThan(0);
        const prev = speakerVoice.get(line.speaker);
        if (prev) expect(prev, `${s.id} speaker ${line.speaker} changes voice`).toBe(line.voice);
        speakerVoice.set(line.speaker, line.voice);
        voiceUse.set(line.voice, (voiceUse.get(line.voice) ?? 0) + 1);
      }
      expect(s.questions.length, s.id).toBeGreaterThanOrEqual(2);
      expect(s.questions.length, s.id).toBeLessThanOrEqual(5);
      for (const q of s.questions) {
        expect(q.groupId, q.id).toBe(s.id);
        expect(q.id.startsWith(`${s.id}-`), q.id).toBe(true);
      }
    }
    for (const v of ['us-male', 'us-female', 'uk-male', 'uk-female']) expect(voiceUse.get(v) ?? 0, v).toBeGreaterThan(0);
  });

  it('contains no Spanish interface text or translations', () => {
    const spanish = /\b(respuesta|pregunta|correcta|significa|traducci[oó]n)\b/i;
    for (const q of allQuestions) {
      expect(spanish.test(q.prompt), q.id).toBe(false);
      expect(spanish.test(q.explanation), q.id).toBe(false);
    }
  });
});
