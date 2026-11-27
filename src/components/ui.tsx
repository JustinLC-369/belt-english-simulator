import type { ReactNode } from 'react';
import { formatSeconds } from '../lib/random';

export function Timer({ seconds, total }: { seconds: number; total: number }) {
  const cls = seconds <= 60 ? 'timer danger' : seconds <= 180 ? 'timer warn' : 'timer';
  return (
    <span className={cls} aria-live="off" title={`Time limit: ${formatSeconds(total)}`}>
      <span aria-hidden="true">⏱</span> {formatSeconds(seconds)}
    </span>
  );
}

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max === 0 ? 0 : Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
      <div style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Modal({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal">
        <h3>{title}</h3>
        <div className="stack">{children}</div>
        <div className="row end" style={{ marginTop: '1.25rem' }}>
          {actions}
        </div>
      </div>
    </div>
  );
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="stat">
      <div className="value">{value}</div>
      <div className="label">{label}</div>
    </div>
  );
}

export function scoreClass(pct: number): 'good' | 'mid' | 'bad' {
  if (pct >= 75) return 'good';
  if (pct >= 55) return 'mid';
  return 'bad';
}
