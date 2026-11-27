import { useMemo, useState } from 'react';
import { computeResult } from '../lib/scoring';
import type { Attempt } from '../types';
import { Modal } from './ui';

export interface HistoryProps {
  attempts: Attempt[];
  onView: (attempt: Attempt) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onBack: () => void;
}

const MODE_LABEL = { exam: 'Full exam', practice: 'Practice', mistakes: 'Mistake review' } as const;

export function History({ attempts, onView, onDelete, onClearAll, onBack }: HistoryProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const rows = useMemo(
    () =>
      [...attempts]
        .filter((a) => a.completedAt)
        .sort((a, b) => (b.completedAt ?? 0) - (a.completedAt ?? 0))
        .map((a) => ({ attempt: a, result: computeResult(a) })),
    [attempts],
  );

  const exams = rows.filter((r) => r.attempt.mode === 'exam');
  const best = exams.reduce<number | null>((acc, r) => (acc === null || r.result.overallPercent > acc ? r.result.overallPercent : acc), null);
  const trend = exams.slice(0, 5).reverse();

  return (
    <div className="stack" style={{ maxWidth: 980, margin: '0 auto' }}>
      <div className="card">
        <div className="row between">
          <div>
            <span className="badge">History</span>
            <h1 style={{ marginTop: '0.4rem' }}>Your attempts</h1>
          </div>
          <div className="row">
            <button type="button" className="btn ghost" onClick={onBack}>
              ← Back
            </button>
            <button type="button" className="btn danger sm" disabled={attempts.length === 0} onClick={() => setConfirmClear(true)}>
              Clear history
            </button>
          </div>
        </div>
        <div className="stats" style={{ marginTop: '0.75rem' }}>
          <div className="stat">
            <div className="value">{exams.length}</div>
            <div className="label">Full exams</div>
          </div>
          <div className="stat">
            <div className="value">{rows.length - exams.length}</div>
            <div className="label">Practice sessions</div>
          </div>
          <div className="stat">
            <div className="value">{best === null ? '–' : `${Math.round(best)}%`}</div>
            <div className="label">Best exam score</div>
          </div>
          <div className="stat">
            <div className="value">{trend.length ? trend.map((r) => `${Math.round(r.result.overallPercent)}`).join(' → ') : '–'}</div>
            <div className="label">Last exam scores (%)</div>
          </div>
        </div>
      </div>

      <div className="card">
        {rows.length === 0 ? (
          <p className="muted">No completed attempts yet.</p>
        ) : (
          <table className="history">
            <thead>
              <tr>
                <th>Date</th>
                <th>Mode</th>
                <th>Questions</th>
                <th>Score</th>
                <th>Est. level</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ attempt, result }) => (
                <tr key={attempt.id}>
                  <td>{new Date(attempt.completedAt ?? attempt.createdAt).toLocaleString()}</td>
                  <td>{MODE_LABEL[attempt.mode]}</td>
                  <td>
                    {result.totalCorrect}/{result.totalQuestions}
                  </td>
                  <td>
                    <strong>{Math.round(result.overallPercent)}%</strong>
                  </td>
                  <td>
                    <span className="badge">{result.estimatedLevel}</span>
                  </td>
                  <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                    <button type="button" className="btn secondary sm" onClick={() => onView(attempt)}>
                      View
                    </button>{' '}
                    <button type="button" className="btn ghost sm" onClick={() => onDelete(attempt.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {confirmClear && (
        <Modal
          title="Clear all history?"
          actions={
            <>
              <button type="button" className="btn secondary" onClick={() => setConfirmClear(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn danger"
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                }}
              >
                Delete everything
              </button>
            </>
          }
        >
          <p>All attempts, results and tracked mistakes stored in this browser will be deleted. This cannot be undone.</p>
        </Modal>
      )}
    </div>
  );
}
