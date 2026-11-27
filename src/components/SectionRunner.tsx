import { useEffect, useMemo, useState } from 'react';
import { getQuestion, passageById, scriptById } from '../data';
import { useCountdown } from '../hooks/useCountdown';
import type { Settings } from '../lib/storage';
import { SECTION_LABELS, type OptionIndex, type SectionRun } from '../types';
import { ListeningPlayer } from './ListeningPlayer';
import { QuestionCard } from './QuestionCard';
import { Modal, ProgressBar, Timer } from './ui';

export interface SectionRunnerProps {
  run: SectionRun;
  mode: 'exam' | 'practice';
  settings: Settings;
  /** e.g. "Section 1 of 3" */
  heading: string;
  onChange: (run: SectionRun) => void;
  onFinish: (run: SectionRun, reason: 'manual' | 'timeout') => void;
  onLeave: () => void;
}

export function SectionRunner({ run, mode, settings, heading, onChange, onFinish, onLeave }: SectionRunnerProps) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!run.startedAt) onChange({ ...run, startedAt: Date.now() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run.startedAt]);

  const total = run.questions.length;
  const presented = run.questions[index];
  const question = presented ? getQuestion(presented.questionId) : undefined;
  const answered = useMemo(
    () => run.questions.filter((q) => run.responses[q.questionId] !== undefined).length,
    [run],
  );

  const endsAt = run.timeLimitSeconds > 0 && run.startedAt ? run.startedAt + run.timeLimitSeconds * 1000 : null;

  const finish = (reason: 'manual' | 'timeout') => {
    if (finished) return;
    setFinished(true);
    onFinish({ ...run, finishedAt: Date.now() }, reason);
  };

  const remaining = useCountdown(endsAt, () => finish('timeout'));

  if (!presented || !question) {
    return (
      <div className="card">
        <p>This section has no questions available.</p>
        <button type="button" className="btn primary" onClick={() => finish('manual')}>
          Continue
        </button>
      </div>
    );
  }

  const selected = run.responses[presented.questionId];
  const isRevealed = mode === 'practice' && revealed.has(presented.questionId);

  const select = (idx: OptionIndex) => {
    if (isRevealed || finished) return;
    onChange({ ...run, responses: { ...run.responses, [presented.questionId]: idx } });
    if (mode === 'practice') {
      setRevealed((prev) => new Set(prev).add(presented.questionId));
    }
  };

  const passage = presented.groupId ? passageById.get(presented.groupId) : undefined;
  const script = presented.groupId ? scriptById.get(presented.groupId) : undefined;
  const hasStimulus = Boolean(passage || script);

  const playsUsed = presented.groupId ? run.playsUsed[presented.groupId] ?? 0 : 0;
  const registerPlay = () => {
    if (!presented.groupId) return;
    onChange({ ...run, playsUsed: { ...run.playsUsed, [presented.groupId]: playsUsed + 1 } });
  };

  const goTo = (i: number) => setIndex(Math.max(0, Math.min(total - 1, i)));
  const isLast = index === total - 1;
  const unanswered = total - answered;

  const requestFinish = () => {
    if (mode === 'exam' && unanswered > 0) setConfirmFinish(true);
    else finish('manual');
  };

  const groupStarts = new Set<number>();
  run.questions.forEach((q, i) => {
    if (i > 0 && q.groupId && q.groupId !== run.questions[i - 1].groupId) groupStarts.add(i);
  });

  return (
    <div>
      <div className="exam-header">
        <div className="row between">
          <div>
            <div className="title">
              {heading} · {SECTION_LABELS[run.section]}
            </div>
            <div className="small muted">
              Question {index + 1} of {total} · {answered} answered
              {mode === 'practice' ? ' · Practice mode: explanations shown after each answer' : ''}
            </div>
          </div>
          <div className="row">
            {endsAt !== null && <Timer seconds={remaining} total={run.timeLimitSeconds} />}
            <button type="button" className="btn ghost sm" onClick={() => setConfirmLeave(true)}>
              {mode === 'exam' ? 'Exit exam' : 'Exit practice'}
            </button>
          </div>
        </div>
        <ProgressBar value={index + 1} max={total} />
      </div>

      <div className={`exam-body ${hasStimulus ? 'with-stimulus' : ''}`}>
        {passage && (
          <div className="card stimulus">
            <div className="question-meta">
              <span className="badge">{passage.genre}</span>
              {mode === 'practice' && <span className="badge neutral">{passage.level}</span>}
            </div>
            <h3>{passage.title}</h3>
            <div className="passage-text">
              {passage.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        )}
        {script && (
          <div className="card stimulus">
            <div className="question-meta">
              <span className="badge">{script.type}</span>
              {mode === 'practice' && <span className="badge neutral">{script.level}</span>}
            </div>
            <h3>{script.title}</h3>
            <ListeningPlayer
              script={script}
              playsUsed={playsUsed}
              maxPlays={isRevealed ? null : settings.maxAudioPlays}
              onPlayStarted={registerPlay}
              rateMultiplier={settings.speechRateMultiplier}
              showTranscript={isRevealed}
            />
          </div>
        )}

        <div className="stack">
          <QuestionCard
            number={index + 1}
            total={total}
            question={question}
            presented={presented}
            selected={selected}
            onSelect={select}
            revealed={isRevealed}
            disabled={finished}
            showMeta={mode === 'practice'}
          />

          <div className="card soft">
            <div className="row between">
              <div className="row">
                <button type="button" className="btn secondary" onClick={() => goTo(index - 1)} disabled={index === 0}>
                  ← Previous
                </button>
                {!isLast && (
                  <button
                    type="button"
                    className="btn primary"
                    onClick={() => goTo(index + 1)}
                    disabled={mode === 'practice' && !isRevealed}
                  >
                    Next →
                  </button>
                )}
                {isLast && (
                  <button
                    type="button"
                    className="btn primary"
                    onClick={requestFinish}
                    disabled={mode === 'practice' && !isRevealed}
                  >
                    {mode === 'exam' ? 'Finish section' : 'Finish practice'}
                  </button>
                )}
              </div>
              {mode === 'exam' && !isLast && (
                <button type="button" className="btn ghost sm" onClick={requestFinish}>
                  Finish section early
                </button>
              )}
            </div>
            {mode === 'exam' && (
              <div style={{ marginTop: '0.9rem' }}>
                <div className="small muted" style={{ marginBottom: '0.4rem' }}>
                  Question navigator
                </div>
                <div className="palette">
                  {run.questions.map((q, i) => (
                    <button
                      key={q.questionId}
                      type="button"
                      className={`${run.responses[q.questionId] !== undefined ? 'answered' : ''} ${i === index ? 'current' : ''} ${
                        groupStarts.has(i) ? 'group-start' : ''
                      }`}
                      onClick={() => goTo(i)}
                      aria-label={`Go to question ${i + 1}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {confirmFinish && (
        <Modal
          title="Finish this section?"
          actions={
            <>
              <button type="button" className="btn secondary" onClick={() => setConfirmFinish(false)}>
                Keep working
              </button>
              <button type="button" className="btn primary" onClick={() => finish('manual')}>
                Finish section
              </button>
            </>
          }
        >
          <p>
            You have {unanswered} unanswered question{unanswered === 1 ? '' : 's'}. Once you finish, you cannot return
            to this section.
          </p>
        </Modal>
      )}

      {confirmLeave && (
        <Modal
          title={mode === 'exam' ? 'Exit the exam?' : 'Exit practice?'}
          actions={
            <>
              <button type="button" className="btn secondary" onClick={() => setConfirmLeave(false)}>
                Stay
              </button>
              <button type="button" className="btn danger" onClick={onLeave}>
                Exit
              </button>
            </>
          }
        >
          <p>
            {mode === 'exam'
              ? 'Your progress is saved and you can resume this exam from the home screen. The section timer keeps running while you are away.'
              : 'Your answers so far will be discarded.'}
          </p>
        </Modal>
      )}
    </div>
  );
}
