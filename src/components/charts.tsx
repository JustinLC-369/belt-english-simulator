import { scoreClass } from './ui';

export interface DonutSegment {
  value: number;
  color: string;
  label: string;
}

export function Donut({
  segments,
  size = 170,
  thickness = 20,
  centerLabel,
  centerSub,
}: {
  segments: DonutSegment[];
  size?: number;
  thickness?: number;
  centerLabel: string;
  centerSub?: string;
}) {
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={centerLabel}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e9edf5" strokeWidth={thickness} />
      {segments.map((s, i) => {
        const len = (s.value / total) * c;
        const el = (
          <circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={thickness}
            strokeDasharray={`${len} ${c - len}`}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        );
        offset += len;
        return el;
      })}
      <text x="50%" y="48%" textAnchor="middle" fontSize={size * 0.2} fontWeight={800} fill="#0b2545">
        {centerLabel}
      </text>
      {centerSub && (
        <text x="50%" y="62%" textAnchor="middle" fontSize={size * 0.075} fill="#6b7280">
          {centerSub}
        </text>
      )}
    </svg>
  );
}

export function HBars({ rows }: { rows: { label: string; value: number; detail?: string }[] }) {
  return (
    <div>
      {rows.map((r) => (
        <div className="bar-row" key={r.label}>
          <div title={r.label} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {r.label}
          </div>
          <div className="bar-track">
            <div className={`bar-fill ${scoreClass(r.value)}`} style={{ width: `${Math.min(100, r.value)}%` }} />
          </div>
          <div style={{ textAlign: 'right', fontWeight: 600 }}>
            {r.value}%{r.detail ? <span className="muted small"> {r.detail}</span> : null}
          </div>
        </div>
      ))}
    </div>
  );
}

export function VBars({ bars }: { bars: { label: string; value: number; total: number }[] }) {
  return (
    <div className="vbars">
      {bars.map((b) => (
        <div className="vbar" key={b.label}>
          <div
            className={`col ${b.total === 0 ? 'empty' : ''}`}
            style={{ height: `${b.total === 0 ? 4 : Math.max(4, b.value)}%` }}
            title={`${b.label}: ${b.value}% (${b.total} items)`}
          >
            <span>{b.total === 0 ? '–' : `${Math.round(b.value)}%`}</span>
          </div>
          <div style={{ marginTop: '0.3rem' }}>{b.label}</div>
          <div style={{ fontSize: '0.68rem' }}>{b.total} q</div>
        </div>
      ))}
    </div>
  );
}
