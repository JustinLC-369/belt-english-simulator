import { useMemo } from 'react';
import { getQuestion, questionsForSection } from '../data';
import { buildAttemptFromQuestions } from '../lib/selection';
import { shuffle } from '../lib/random';
import { deriveMistakes, seenQuestionIds, type Settings } from '../lib/storage';
import { SECTION_LABELS, SECTIONS, type Attempt, type Question, type Section } from '../types';

export interface MistakeReviewProps {
  attempts: Attempt[];
  settings: Settings;
  onStart: (attempt: Attempt) => void;
  onBack: () => void;
}

interface TopicGroup {
  section: Section;
  topic: string;
  questions: Question[];
}

export function MistakeReview({ attempts, settings, onStart, onBack }: MistakeReviewProps) {
  const { current, mastered, groups } = useMemo(() => {
    const records = deriveMistakes(attempts);
    const currentQs = records
      .filter((r) => r.currentlyWrong)
      .map((r) => getQuestion(r.questionId))
      .filter((q): q is Question => Boolean(q));
    const masteredCount = records.filter((r) => !r.currentlyWrong && r.timesWrong > 0).length;
    const map = new Map<string, TopicGroup>();
    for (const q of currentQs) {
      const key = `${q.section}::${q.topic}`;
      const g = map.get(key) ?? { section: q.section, topic: q.topic, questions: [] };
      g.questions.push(q);
      map.set(key, g);
    }
    const sorted = [...map.values()].sort((a, b) => b.questions.length - a.questions.length);
    return { current: currentQs, mastered: masteredCount, groups: sorted };
  }, [attempts]);

  const practiceQuestions = (qs: Question[]) => {
    onStart(buildAttemptFromQuestions(qs, 'mistakes', settings));
  };

  /** Selects fresh questions from the bank that target the topics with most mistakes. */
  const newExercises = () => {
    const seen = seenQuestionIds(attempts);
    const mistakeIds = new Set(current.map((q) => q.id));
    const weakTopics = groups.slice(0, 6);
    const chosen: Question[] = [];
    const chosenIds = new Set<string>();
    const perTopic = Math.max(2, Math.ceil(20 / Math.max(1, weakTopics.length)));
    for (const g of weakTopics) {
      const pool = questionsForSection(g.section).filter((q) => q.topic === g.topic && !mistakeIds.has(q.id));
      const fresh = shuffle(pool.filter((q) => !seen.has(q.id)));
      const rest = shuffle(pool.filter((q) => seen.has(q.id)));
      for (const q of [...fresh, ...rest]) {
        if (chosen.length >= 24) break;
        if (chosenIds.has(q.id)) continue;
        // For reading/listening add the whole passage/script so the stimulus is complete.
        if (q.groupId) {
          const siblings = questionsForSection(g.section).filter((s) => s.groupId === q.groupId && !chosenIds.has(s.id));
          for (const s of siblings) {
            chosen.push(s);
            chosenIds.add(s.id);
          }
        } else {
          chosen.push(q);
          chosenIds.add(q.id);
        }
        if (chosen.filter((c) => c.topic === g.topic).length >= perTopic) break;
      }
    }
    if (chosen.length > 0) onStart(buildAttemptFromQuestions(chosen, 'mistakes', settings));
  };

  return (
    <div className="stack" style={{ maxWidth: 900, margin: '0 auto' }}>
      <div className="card">
        <span className="badge">Mistake Review</span>
        <h1 style={{ marginTop: '0.5rem' }}>Your mistakes</h1>
        <p className="muted">
          Every question you answered incorrectly in an exam or practice session is tracked here until you answer it
          correctly again. Unanswered questions are not counted as mistakes.
        </p>
        <div className="stats">
          <div className="stat">
            <div className="value">{current.length}</div>
            <div className="label">Open mistakes</div>
          </div>
          <div className="stat">
            <div className="value">{mastered}</div>
            <div className="label">Corrected since</div>
          </div>
          <div className="stat">
            <div className="value">{groups.length}</div>
            <div className="label">Topics affected</div>
          </div>
        </div>
        <div className="row" style={{ marginTop: '1rem' }}>
          <button
            type="button"
            className="btn primary"
            disabled={current.length === 0}
            onClick={() => practiceQuestions(current)}
          >
            Practice all mistakes ({current.length})
          </button>
          <button type="button" className="btn secondary" disabled={groups.length === 0} onClick={newExercises}>
            New exercises on my weak topics
          </button>
          <button type="button" className="btn ghost" onClick={onBack}>
            ← Back
          </button>
        </div>
        {current.length === 0 && (
          <div className="notice" style={{ marginTop: '1rem' }}>
            No open mistakes yet. Complete a full exam simulation or a practice session and your incorrect answers will
            appear here.
          </div>
        )}
      </div>

      {SECTIONS.map((section) => {
        const sectionGroups = groups.filter((g) => g.section === section);
        if (sectionGroups.length === 0) return null;
        return (
          <div className="card" key={section}>
            <h3>{SECTION_LABELS[section]}</h3>
            <div className="stack">
              {sectionGroups.map((g) => (
                <div className="row between" key={g.topic} style={{ borderBottom: '1px solid var(--line)', paddingBottom: '0.5rem' }}>
                  <div>
                    <strong>{g.topic}</strong>
                    <div className="small muted">
                      {g.questions.length} question{g.questions.length === 1 ? '' : 's'} ·{' '}
                      {[...new Set(g.questions.map((q) => q.level))].join(', ')}
                    </div>
                  </div>
                  <button type="button" className="btn secondary sm" onClick={() => practiceQuestions(g.questions)}>
                    Practice ({g.questions.length})
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
