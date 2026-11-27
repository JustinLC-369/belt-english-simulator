import { useState } from 'react';
import type { Settings } from '../lib/storage';
import { EXAM_SECTION_SECONDS, SECTION_LABELS, type Attempt, type Section, type SectionRun } from '../types';
import { AudioCheck } from './AudioCheck';
import { SectionRunner } from './SectionRunner';
import { Modal } from './ui';

const INSTRUCTIONS: Record<Section, string[]> = {
  language: [
    'This section tests grammar, vocabulary, collocations and sentence structure in a business context.',
    'Each question has four options and exactly one correct answer.',
    'Use the navigator to move between questions; you can change an answer at any time before the section ends.',
    'There is no penalty for incorrect answers, so answer every question.',
  ],
  reading: [
    'You will read several texts: emails, announcements, reports and articles of different lengths.',
    'Questions test the main idea, specific details, inferences, the author’s purpose and vocabulary in context.',
    'The text stays visible while you answer its questions. Read carefully: options often paraphrase the text.',
    'Manage your time: about one minute per question.',
  ],
  listening: [
    'You will hear conversations, meetings, phone calls, presentations, announcements and instructions.',
    'Each recording can be played a limited number of times. Playback cannot be paused mid-way; it can only be stopped.',
    'No transcript is shown during the exam. Transcripts become available in the results review.',
    'Answer the questions about each recording before moving to the next one.',
  ],
};

function nextIndex(attempt: Attempt): number {
  return attempt.sections.findIndex((s) => !s.finishedAt);
}

export interface ExamFlowProps {
  attempt: Attempt;
  settings: Settings;
  onUpdate: (attempt: Attempt) => void;
  onComplete: (attempt: Attempt) => void;
  /** Discard the exam entirely (from the instructions screen). */
  onAbandon: () => void;
  /** Leave mid-section; the exam stays resumable from the home screen. */
  onExit: () => void;
}

export function ExamFlow({ attempt, settings, onUpdate, onComplete, onAbandon, onExit }: ExamFlowProps) {
  const [timeoutNotice, setTimeoutNotice] = useState<Section | null>(null);
  const [audioOk, setAudioOk] = useState<boolean | null>(null);
  const [confirmAbandon, setConfirmAbandon] = useState(false);

  const idx = nextIndex(attempt);
  if (idx === -1) {
    return null;
  }
  const run = attempt.sections[idx];
  const totalSections = attempt.sections.length;

  const replaceRun = (updated: SectionRun): Attempt => ({
    ...attempt,
    sections: attempt.sections.map((s, i) => (i === idx ? updated : s)),
  });

  const startSection = () => {
    onUpdate(replaceRun({ ...run, startedAt: Date.now() }));
    setTimeoutNotice(null);
  };

  const finishSection = (updated: SectionRun, reason: 'manual' | 'timeout') => {
    const next = replaceRun(updated);
    if (idx === totalSections - 1) {
      onComplete({ ...next, completedAt: Date.now() });
    } else {
      onUpdate(next);
      setTimeoutNotice(reason === 'timeout' ? run.section : null);
      setAudioOk(null);
    }
  };

  if (!run.startedAt) {
    const minutes = Math.round((run.timeLimitSeconds || EXAM_SECTION_SECONDS[run.section]) / 60);
    return (
      <div className="stack" style={{ maxWidth: 860, margin: '0 auto' }}>
        {timeoutNotice && (
          <div className="notice warn">
            Time is up for {SECTION_LABELS[timeoutNotice]}. Your answers were saved automatically and the exam has moved
            to the next section.
          </div>
        )}
        <div className="card">
          <span className="badge">
            Section {idx + 1} of {totalSections}
          </span>
          <h1 style={{ marginTop: '0.5rem' }}>{SECTION_LABELS[run.section]}</h1>
          <div className="stats" style={{ margin: '1rem 0' }}>
            <div className="stat">
              <div className="value">{run.questions.length}</div>
              <div className="label">Questions</div>
            </div>
            <div className="stat">
              <div className="value">{minutes} min</div>
              <div className="label">Time limit</div>
            </div>
            <div className="stat">
              <div className="value">4</div>
              <div className="label">Options per question</div>
            </div>
            {run.section === 'listening' && (
              <div className="stat">
                <div className="value">{attempt.settings.maxAudioPlays}</div>
                <div className="label">Plays per recording</div>
              </div>
            )}
          </div>
          <h3>Instructions</h3>
          <ul className="clean">
            {INSTRUCTIONS[run.section].map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              The timer starts when you press <strong>Start section</strong>. When time runs out, your answers are saved
              and the exam continues automatically.
            </li>
          </ul>
        </div>

        {run.section === 'listening' && (
          <div className="card">
            <AudioCheck rateMultiplier={settings.speechRateMultiplier} onResult={setAudioOk} />
          </div>
        )}

        <div className="row between">
          <button type="button" className="btn ghost" onClick={() => setConfirmAbandon(true)}>
            Abandon exam
          </button>
          <div className="row">
            {run.section === 'listening' && audioOk === null && (
              <span className="small muted">Please run the audio check before starting.</span>
            )}
            <button
              type="button"
              className="btn primary lg"
              onClick={startSection}
              disabled={run.section === 'listening' && audioOk === null}
            >
              Start section
            </button>
          </div>
        </div>

        {confirmAbandon && (
          <Modal
            title="Abandon this exam?"
            actions={
              <>
                <button type="button" className="btn secondary" onClick={() => setConfirmAbandon(false)}>
                  Keep exam
                </button>
                <button type="button" className="btn danger" onClick={onAbandon}>
                  Abandon
                </button>
              </>
            }
          >
            <p>The exam in progress will be discarded and will not appear in your history.</p>
          </Modal>
        )}
      </div>
    );
  }

  return (
    <SectionRunner
      key={run.section}
      run={run}
      mode="exam"
      settings={settings}
      heading={`Section ${idx + 1} of ${totalSections}`}
      onChange={(updated) => onUpdate(replaceRun(updated))}
      onFinish={finishSection}
      onLeave={onExit}
    />
  );
}
