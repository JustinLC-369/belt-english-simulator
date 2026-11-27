import { getQuestion } from '../data';
import {
  CEFR_LEVELS,
  SECTION_LABELS,
  type Attempt,
  type AttemptResult,
  type CEFRLevel,
  type LevelScore,
  type QuestionResult,
  type Section,
  type SectionScore,
  type TopicScore,
} from '../types';
import { percent } from './random';

/**
 * Orientative mapping from overall accuracy to a CEFR band. This is a practice estimate only;
 * it is NOT the official BELT scoring system and not a certification.
 */
export const CEFR_THRESHOLDS: { min: number; level: CEFRLevel }[] = [
  { min: 94, level: 'C2' },
  { min: 86, level: 'C1' },
  { min: 78, level: 'B2+' },
  { min: 68, level: 'B2' },
  { min: 58, level: 'B1+' },
  { min: 45, level: 'B1' },
  { min: 30, level: 'A2' },
  { min: 0, level: 'A1' },
];

export function estimateLevel(overallPercent: number, levels: LevelScore[]): CEFRLevel {
  let estimate: CEFRLevel = 'A1';
  for (const t of CEFR_THRESHOLDS) {
    if (overallPercent >= t.min) {
      estimate = t.level;
      break;
    }
  }
  // Sanity adjustment: a C1/C2 estimate requires reasonable accuracy on advanced items.
  const advanced = levels.filter((l) => l.level === 'C1' || l.level === 'C2');
  const advTotal = advanced.reduce((a, l) => a + l.total, 0);
  const advCorrect = advanced.reduce((a, l) => a + l.correct, 0);
  if (advTotal >= 6 && advCorrect / advTotal < 0.5 && (estimate === 'C1' || estimate === 'C2')) {
    estimate = 'B2+';
  }
  return estimate;
}

export function sectionTimeSpent(run: Attempt['sections'][number]): number {
  if (!run.startedAt) return 0;
  const end = run.finishedAt ?? Date.now();
  const spent = Math.max(0, Math.round((end - run.startedAt) / 1000));
  return run.timeLimitSeconds > 0 ? Math.min(spent, run.timeLimitSeconds) : spent;
}

const TOPIC_ADVICE: Record<string, string> = {
  'Present, past and future tenses':
    'Review when English uses the present simple vs continuous and the past simple vs continuous, and practise future forms (will, going to, present continuous for arrangements, future perfect).',
  'Present perfect and past perfect':
    'Contrast the present perfect (result or unfinished time: already, yet, since, for) with the past simple, and use the past perfect for the earlier of two past events.',
  Conditionals:
    'Drill the four basic conditionals with time markers, paying attention to the tense in the if-clause (no will after if) and to unless, provided that and as long as.',
  'Mixed conditionals':
    'Practise sentences where the condition and the result are in different times, e.g. "If we had invested earlier, we would be market leaders now."',
  'Passive voice':
    'Work on passives with modals and perfect tenses, causative structures (have something done) and reporting passives (is said to, is expected to).',
  'Reported speech':
    'Review tense back-shift, pronoun and time-expression changes, and reporting verbs with their patterns (suggest doing, advise someone to do, deny doing).',
  'Modal verbs':
    'Focus on modals of deduction (must have, can’t have, might have) and on the difference between obligation, advice and permission in formal business English.',
  'Phrasal verbs':
    'Build a list of business phrasal verbs (take on, draw up, phase out, follow up on, scale back, put forward) and learn whether they are separable.',
  Prepositions:
    'Memorise dependent prepositions after verbs, nouns and adjectives (responsible for, comply with, an increase in, on behalf of, in charge of).',
  'Articles and determiners':
    'Review the use of a/an, the and zero article with countable, uncountable and abstract nouns, and quantifiers such as few/a few, little/a little, much/many.',
  'Gerunds and infinitives':
    'Learn which verbs take -ing, which take to-infinitive and which change meaning (stop doing vs stop to do, remember doing vs remember to do).',
  'Relative clauses':
    'Practise defining vs non-defining clauses, the use of whose, where, which and whom, and when the relative pronoun can be omitted.',
  'Subject-verb agreement':
    'Watch out for collective nouns, indefinite pronouns (everyone, each), quantities (a number of vs the number of) and inverted sentences.',
  'Advanced sentence structures':
    'Study cleft sentences, participle clauses, the subjunctive after insist/recommend/demand and emphatic structures used in formal writing.',
  Inversion:
    'Practise inversion after negative adverbials (Not only, Under no circumstances, Seldom, Only after) and in conditionals without if (Had we known, Should you need).',
  'Word formation':
    'Review prefixes and suffixes that form nouns, adjectives and adverbs from business roots (compete, rely, profit, economy, sustain) and watch for near-synonyms with different meanings.',
  Collocations:
    'Learn verb-noun and adjective-noun collocations used at work (meet a deadline, reach an agreement, raise concerns, strong demand, heavy workload).',
  'Business vocabulary':
    'Build a glossary of finance, HR, procurement and operations terms (turnover, overhead, redundancy, lead time, stakeholder, benchmark, margin) and check precise meanings.',
  'Connectors and linking words':
    'Compare contrast connectors (whereas, nevertheless, although vs despite), cause and result (hence, consequently) and condition (provided that, unless) and check punctuation.',
  'Main idea':
    'Read the first and last sentences of each paragraph first and summarise the text in one sentence before looking at the options.',
  'Specific detail':
    'Locate the relevant sentence, then compare each option with it carefully: distractors often change one quantity, time or subject.',
  Inference:
    'Base inferences strictly on the evidence in the text and eliminate options that go further than what the author actually implies.',
  "Author's purpose":
    'Ask why the text was written (to inform, request, warn, persuade, apologise) and notice the register and the call to action.',
  'Vocabulary in context':
    'Use the surrounding sentence to work out meaning; the correct option fits the context, not just the dictionary definition of the word.',
  Conclusion:
    'Look for the logical consequence of the facts presented, especially in reports and status updates, and avoid options that overstate the result.',
  Paraphrase:
    'Practise restating sentences in your own words; the correct option keeps the meaning while changing the grammar and vocabulary.',
  'Tone and attitude':
    'Pay attention to hedging, intensifiers and evaluative language to identify whether the writer is critical, cautious, enthusiastic or neutral.',
  Gist:
    'Listen for the overall purpose of the exchange first, then focus on details on the second play.',
  "Speaker's attitude":
    'Notice intonation cues in the wording (frankly, I’m afraid, to be honest, that said) that signal agreement, doubt or disagreement.',
  'Purpose and function':
    'Identify why the speaker is talking (to request, confirm, complain, reassure) from the opening and closing lines.',
  'Numbers and facts':
    'Write down figures, dates and times as you hear them and watch for corrections or revised numbers later in the recording.',
  'Next action':
    'Listen for commitments and future arrangements near the end of the recording (I’ll send, let’s meet, could you...).',
};

function sectionAdvice(section: Section, score: SectionScore): string | null {
  if (score.total === 0) return null;
  if (score.percent >= 80) return null;
  switch (section) {
    case 'language':
      return 'Language Knowledge: dedicate daily 20-minute drills to the grammar areas listed above and re-take practice sets of 20 questions until you consistently score above 80%.';
    case 'reading':
      return 'Reading Comprehension: read business emails, reports and press releases in English every day, summarising each paragraph in one line and practising timed sets (one minute per question).';
    case 'listening':
      return 'Listening Comprehension: listen to business podcasts and meeting recordings with both US and UK speakers, take notes on figures and decisions, and replay practice scripts without the transcript before reading it.';
  }
}

export function computeResult(attempt: Attempt): AttemptResult {
  const questions: QuestionResult[] = [];
  const sections: SectionScore[] = [];

  for (const run of attempt.sections) {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    for (const pq of run.questions) {
      const q = getQuestion(pq.questionId);
      const selected = run.responses[pq.questionId];
      const answered = selected !== undefined;
      const isCorrect = answered && selected === pq.answer;
      if (!answered) unanswered += 1;
      else if (isCorrect) correct += 1;
      else incorrect += 1;
      questions.push({
        questionId: pq.questionId,
        section: pq.section,
        level: q?.level ?? 'B2',
        topic: q?.topic ?? 'Unknown',
        selected,
        correct: pq.answer,
        isCorrect,
        answered,
      });
    }
    sections.push({
      section: run.section,
      total: run.questions.length,
      correct,
      incorrect,
      unanswered,
      percent: percent(correct, run.questions.length),
      timeSpentSeconds: sectionTimeSpent(run),
    });
  }

  const totalQuestions = questions.length;
  const totalCorrect = questions.filter((q) => q.isCorrect).length;
  const totalUnanswered = questions.filter((q) => !q.answered).length;
  const totalIncorrect = totalQuestions - totalCorrect - totalUnanswered;
  const overallPercent = percent(totalCorrect, totalQuestions);

  const levels: LevelScore[] = CEFR_LEVELS.map((level) => {
    const items = questions.filter((q) => q.level === level);
    const c = items.filter((q) => q.isCorrect).length;
    return { level, total: items.length, correct: c, percent: percent(c, items.length) };
  });

  const topicMap = new Map<string, TopicScore>();
  for (const q of questions) {
    const key = `${q.section}::${q.topic}`;
    const t = topicMap.get(key) ?? { topic: q.topic, section: q.section, total: 0, correct: 0, percent: 0 };
    t.total += 1;
    if (q.isCorrect) t.correct += 1;
    topicMap.set(key, t);
  }
  const topics = [...topicMap.values()].map((t) => ({ ...t, percent: percent(t.correct, t.total) }));
  topics.sort((a, b) => b.percent - a.percent || b.total - a.total);

  const eligible = topics.filter((t) => t.total >= 2);
  const strengths = eligible.filter((t) => t.percent >= 75).slice(0, 6);
  const weaknesses = [...eligible]
    .filter((t) => t.percent < 70)
    .sort((a, b) => a.percent - b.percent || b.total - a.total)
    .slice(0, 8);

  const recommendations: string[] = [];
  for (const w of weaknesses) {
    const advice = TOPIC_ADVICE[w.topic];
    if (advice) recommendations.push(`${w.topic} (${w.correct}/${w.total} correct): ${advice}`);
  }
  for (const s of sections) {
    const advice = sectionAdvice(s.section, s);
    if (advice) recommendations.push(advice);
  }
  if (totalUnanswered >= Math.max(3, Math.round(totalQuestions * 0.05))) {
    recommendations.push(
      `Time management: you left ${totalUnanswered} questions unanswered. In the real test there is no penalty for guessing, so always select an answer before moving on and keep a pace of about one question every 24 seconds in Language Knowledge.`,
    );
  }
  const weakestSection = [...sections].filter((s) => s.total > 0).sort((a, b) => a.percent - b.percent)[0];
  if (weakestSection && sections.length > 1) {
    recommendations.push(
      `Prioritise ${SECTION_LABELS[weakestSection.section]} in your next study sessions: it is currently your lowest section at ${weakestSection.percent}%.`,
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Excellent performance across the board. Keep practising with C1 and C2 items and timed full simulations to maintain speed and accuracy under pressure.',
    );
  }

  return {
    attemptId: attempt.id,
    mode: attempt.mode,
    completedAt: attempt.completedAt ?? Date.now(),
    overallPercent,
    totalQuestions,
    totalCorrect,
    totalIncorrect,
    totalUnanswered,
    estimatedLevel: estimateLevel(overallPercent, levels),
    sections,
    levels,
    topics,
    strengths,
    weaknesses,
    recommendations,
    questions,
  };
}
