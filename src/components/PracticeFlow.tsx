import type { Settings } from '../lib/storage';
import type { Attempt, SectionRun } from '../types';
import { SectionRunner } from './SectionRunner';

export interface PracticeFlowProps {
  attempt: Attempt;
  settings: Settings;
  onUpdate: (attempt: Attempt) => void;
  onComplete: (attempt: Attempt) => void;
  onAbandon: () => void;
}

/** Runs the sections of a practice / mistake-review attempt one after another, untimed. */
export function PracticeFlow({ attempt, settings, onUpdate, onComplete, onAbandon }: PracticeFlowProps) {
  const idx = attempt.sections.findIndex((s) => !s.finishedAt);
  if (idx === -1) return null;
  const run = attempt.sections[idx];

  const replaceRun = (updated: SectionRun): Attempt => ({
    ...attempt,
    sections: attempt.sections.map((s, i) => (i === idx ? updated : s)),
  });

  return (
    <SectionRunner
      key={run.section}
      run={run}
      mode="practice"
      settings={settings}
      heading={attempt.mode === 'mistakes' ? 'Mistake Review' : 'Practice'}
      onChange={(updated) => onUpdate(replaceRun(updated))}
      onFinish={(updated) => {
        const next = replaceRun(updated);
        if (idx === attempt.sections.length - 1) onComplete({ ...next, completedAt: Date.now() });
        else onUpdate(next);
      }}
      onLeave={onAbandon}
    />
  );
}
