import { useMemo, useState } from 'react';
import { getQuestion, passageById, scriptById } from '../data';
import { formatSeconds } from '../lib/random';
import { computeResult } from '../lib/scoring';
import {
  CEFR_DESCRIPTIONS,
  SECTION_LABELS,
  type Attempt,
  type PresentedQuestion,
  type Question,
  type QuestionResult,
  type SectionRun,
} from '../types';
import { Donut, HBars, VBars } from './charts';
import { QuestionCard } from './QuestionCard';
import { Stat } from './ui';

type Filter = 'all' | 'incorrect' | 'unanswered' | 'correct';

export interface ResultsProps {
  attempt: Attempt;
  onHome: () => void;
  onPracticeQuestions: (questions: Question[]) => void;
}

const MODE_LABEL = { exam: 'Full Exam Simulation', practice: 'Practice Session', mistakes: 'Mistake Review' } as const;

export function Results({ attempt, onHome, onPracticeQuestions }: ResultsProps) {
  const result = useMemo(() => computeResult(attempt), [attempt]);
  const [filter, setFilter] = useState<Filter>('all');

  const resultById = useMemo(() => new Map(result.questions.map((q) => [q.questionId, q])), [result]);

  const wrongQuestions = result.questions
    .filter((q) => q.answered && !q.isCorrect)
    .map((q) => getQuestion(q.questionId))
    .filter((q): q is Question => Boolean(q));

  const matches = (r: QuestionResult) =>
    filter === 'all' ||
    (filter === 'incorrect' && r.answered && !r.isCorrect) ||
    (filter === 'unanswered' && !r.answered) ||
    (filter === 'correct' && r.isCorrect);

  return (
    <div className="stack">
      <div className="card">
        <div className="row between" style={{ marginBottom: '0.75rem' }}>
          <div>
            <span className="badge">{MODE_LABEL[attempt.mode]}</span>
            <h1 style={{ marginTop: '0.4rem' }}>Results</h1>
            <div className="small muted">Completed {new Date(result.completedAt).toLocaleString()}</div>
          </div>
          <div className="row">
            {wrongQuestions.length > 0 && (
              <button type="button" className="btn secondary" onClick={() => onPracticeQuestions(wrongQuestions)}>
                Practice the {wrongQuestions.length} mistakes
              </button>
            )}
            <button type="button" className="btn primary" onClick={onHome}>
              Back to home
            </button>
          </div>
        </div>

        <div className="score-hero">
          <Donut
            segments={[
              { value: result.totalCorrect, color: '#15803d', label: 'Correct' },
              { value: result.totalIncorrect, color: '#b91c1c', label: 'Incorrect' },
              { value: result.totalUnanswered, color: '#cbd5e1', label: 'Unanswered' },
            ]}
            centerLabel={`${Math.round(result.overallPercent)}%`}
            centerSub="Overall score"
          />
          <div className="stack">
            <div className="row">
              <span className="level-pill">
                {result.estimatedLevel} <small>{CEFR_DESCRIPTIONS[result.estimatedLevel]}</small>
              </span>
              <span className="muted">Estimated CEFR level (practice estimate)</span>
            </div>
            <div className="stats">
              <Stat value={result.totalCorrect} label="Correct" />
              <Stat value={result.totalIncorrect} label="Incorrect" />
              <Stat value={result.totalUnanswered} label="Unanswered" />
              <Stat
                value={formatSeconds(result.sections.reduce((a, s) => a + s.timeSpentSeconds, 0))}
                label="Total time"
              />
            </div>
            <div className="notice small">
              This level is an orientative estimate produced by an independent practice tool. It is not an official
              certification and does not reproduce the scoring system of the BELT or any other test provider.
            </div>
          </div>
        </div>
      </div>

      <div className="grid cols-2">
        <div className="card">
          <h3>Score by section</h3>
          <HBars
            rows={result.sections.map((s) => ({
              label: SECTION_LABELS[s.section],
              value: s.percent,
              detail: `${s.correct}/${s.total}`,
            }))}
          />
          <table className="history" style={{ marginTop: '0.75rem' }}>
            <thead>
              <tr>
                <th>Section</th>
                <th>Correct</th>
                <th>Incorrect</th>
                <th>Unanswered</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {result.sections.map((s, i) => {
                const run = attempt.sections[i];
                return (
                  <tr key={s.section}>
                    <td>{SECTION_LABELS[s.section]}</td>
                    <td>{s.correct}</td>
                    <td>{s.incorrect}</td>
                    <td>{s.unanswered}</td>
                    <td>
                      {formatSeconds(s.timeSpentSeconds)}
                      {run?.timeLimitSeconds ? <span className="muted"> / {formatSeconds(run.timeLimitSeconds)}</span> : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="card">
          <h3>Performance by difficulty level</h3>
          <VBars bars={result.levels.map((l) => ({ label: l.level, value: l.percent, total: l.total }))} />
          <p className="small muted" style={{ marginTop: '0.75rem' }}>
            Accuracy per CEFR level of the questions in this attempt. Consistent accuracy above 70% at a level suggests
            you are comfortable there.
          </p>
        </div>
      </div>

      <div className="grid cols-2">
        <div className="card">
          <h3>Strengths</h3>
          {result.strengths.length === 0 ? (
            <p className="muted">No topic reached 75% with at least two questions yet.</p>
          ) : (
            <ul className="clean">
              {result.strengths.map((t) => (
                <li key={`${t.section}-${t.topic}`}>
                  <strong>{t.topic}</strong> <span className="badge good">{t.percent}%</span>{' '}
                  <span className="muted small">
                    {t.correct}/{t.total} · {SECTION_LABELS[t.section]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card">
          <h3>Areas that need improvement</h3>
          {result.weaknesses.length === 0 ? (
            <p className="muted">No clear weaknesses detected in this attempt.</p>
          ) : (
            <ul className="clean">
              {result.weaknesses.map((t) => (
                <li key={`${t.section}-${t.topic}`}>
                  <strong>{t.topic}</strong> <span className="badge bad">{t.percent}%</span>{' '}
                  <span className="muted small">
                    {t.correct}/{t.total} · {SECTION_LABELS[t.section]}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Personalised study recommendations</h3>
        <ul className="clean">
          {result.recommendations.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <div className="row between">
          <h3 style={{ marginBottom: 0 }}>Question review</h3>
          <div className="chips">
            {(['all', 'incorrect', 'unanswered', 'correct'] as Filter[]).map((f) => (
              <button key={f} type="button" className={`chip ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        {attempt.sections.map((run) => (
          <SectionReview key={run.section} run={run} resultById={resultById} matches={matches} />
        ))}
      </div>
    </div>
  );
}

function SectionReview({
  run,
  resultById,
  matches,
}: {
  run: SectionRun;
  resultById: Map<string, QuestionResult>;
  matches: (r: QuestionResult) => boolean;
}) {
  // Group consecutive questions that share a passage/script.
  const groups: { groupId?: string; items: { pq: PresentedQuestion; number: number }[] }[] = [];
  run.questions.forEach((pq, i) => {
    const last = groups[groups.length - 1];
    if (last && last.groupId === pq.groupId && pq.groupId) last.items.push({ pq, number: i + 1 });
    else groups.push({ groupId: pq.groupId, items: [{ pq, number: i + 1 }] });
  });

  const visible = groups
    .map((g) => ({ ...g, items: g.items.filter((it) => matches(resultById.get(it.pq.questionId)!)) }))
    .filter((g) => g.items.length > 0);

  if (visible.length === 0) return null;

  return (
    <div style={{ marginTop: '1rem' }}>
      <h4 style={{ marginBottom: '0.5rem' }}>{SECTION_LABELS[run.section]}</h4>
      {visible.map((g, gi) => {
        const passage = g.groupId ? passageById.get(g.groupId) : undefined;
        const script = g.groupId ? scriptById.get(g.groupId) : undefined;
        return (
          <div className={g.groupId ? 'review-group' : ''} key={g.groupId ?? gi}>
            {passage && (
              <details className="review-item" style={{ marginBottom: '0.5rem' }}>
                <summary>
                  <span className="badge">{passage.genre}</span> {passage.title} <span className="badge neutral">{passage.level}</span>
                  <span className="muted small">Show text</span>
                </summary>
                <div className="passage-text">
                  {passage.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </details>
            )}
            {script && (
              <details className="review-item" style={{ marginBottom: '0.5rem' }}>
                <summary>
                  <span className="badge">{script.type}</span> {script.title} <span className="badge neutral">{script.level}</span>
                  <span className="muted small">Show transcript</span>
                </summary>
                <p className="muted small">{script.context}</p>
                <div className="transcript" style={{ borderTop: 'none', paddingTop: 0 }}>
                  {script.lines.map((l, i) => (
                    <div className="line" key={i}>
                      <b>{l.speaker}:</b> {l.text}
                    </div>
                  ))}
                </div>
              </details>
            )}
            <div className="stack">
              {g.items.map(({ pq, number }) => {
                const q = getQuestion(pq.questionId);
                const r = resultById.get(pq.questionId)!;
                if (!q) return null;
                return (
                  <details className="review-item" key={pq.questionId}>
                    <summary>
                      <span className={`badge ${!r.answered ? 'neutral' : r.isCorrect ? 'good' : 'bad'}`}>
                        {!r.answered ? 'Unanswered' : r.isCorrect ? 'Correct' : 'Incorrect'}
                      </span>
                      Q{number} · {q.topic} <span className="badge neutral">{q.level}</span>
                      <span className="muted small" style={{ fontWeight: 400 }}>
                        {q.prompt.length > 90 ? `${q.prompt.slice(0, 90)}…` : q.prompt}
                      </span>
                    </summary>
                    <QuestionCard
                      number={number}
                      total={run.questions.length}
                      question={q}
                      presented={pq}
                      selected={run.responses[pq.questionId]}
                      revealed
                      disabled
                      showMeta
                    />
                  </details>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
