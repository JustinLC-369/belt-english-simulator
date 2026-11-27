import { useMemo, useState } from 'react';
import { listeningScripts, questionsForSection, readingPassages } from '../data';
import { CEFR_DESCRIPTIONS, CEFR_LEVELS, SECTION_LABELS, SECTIONS, type CEFRLevel, type Section } from '../types';

export interface PracticeSetupProps {
  onStart: (config: { section: Section; levels: CEFRLevel[]; count: number }) => void;
  onBack: () => void;
}

const COUNTS = [5, 10, 15, 20, 30];

export function PracticeSetup({ onStart, onBack }: PracticeSetupProps) {
  const [section, setSection] = useState<Section>('language');
  const [levels, setLevels] = useState<CEFRLevel[]>([]);
  const [count, setCount] = useState(10);

  const available = useMemo(() => {
    const pool = questionsForSection(section).filter((q) => levels.length === 0 || levels.includes(q.level));
    return pool.length;
  }, [section, levels]);

  const groups = useMemo(() => {
    if (section === 'language') return null;
    const list = section === 'reading' ? readingPassages : listeningScripts;
    return list.filter((g) => levels.length === 0 || levels.includes(g.level)).length;
  }, [section, levels]);

  const toggleLevel = (level: CEFRLevel) =>
    setLevels((prev) => (prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]));

  const presets: { label: string; levels: CEFRLevel[] }[] = [
    { label: 'All levels', levels: [] },
    { label: 'Foundation (A1–B1)', levels: ['A1', 'A2', 'B1'] },
    { label: 'Intermediate (B1+–B2)', levels: ['B1+', 'B2'] },
    { label: 'Advanced (B2+–C2)', levels: ['B2+', 'C1', 'C2'] },
  ];

  const effectiveCount = Math.min(count, available);

  return (
    <div className="stack" style={{ maxWidth: 820, margin: '0 auto' }}>
      <div className="card">
        <span className="badge">Practice Mode</span>
        <h1 style={{ marginTop: '0.5rem' }}>Set up a practice session</h1>
        <p className="muted">
          Untimed practice with immediate feedback: after each answer you see the correct option, a detailed
          explanation and, for listening, the transcript.
        </p>

        <div className="stack" style={{ marginTop: '1rem' }}>
          <div className="field">
            <label>Section</label>
            <div className="chips">
              {SECTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`chip ${section === s ? 'on' : ''}`}
                  onClick={() => setSection(s)}
                >
                  {SECTION_LABELS[s]}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Difficulty (CEFR levels)</label>
            <div className="chips" style={{ marginBottom: '0.4rem' }}>
              {presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  className={`chip ${JSON.stringify(p.levels) === JSON.stringify(levels) ? 'on' : ''}`}
                  onClick={() => setLevels(p.levels)}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="chips">
              {CEFR_LEVELS.map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`chip ${levels.includes(l) ? 'on' : ''}`}
                  onClick={() => toggleLevel(l)}
                  title={CEFR_DESCRIPTIONS[l]}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="small muted">
              {levels.length === 0 ? 'No filter: questions from every level.' : `Selected: ${levels.join(', ')}`}
            </div>
          </div>

          <div className="field">
            <label>Number of questions</label>
            <div className="chips">
              {COUNTS.map((c) => (
                <button key={c} type="button" className={`chip ${count === c ? 'on' : ''}`} onClick={() => setCount(c)}>
                  {c}
                </button>
              ))}
            </div>
            <div className="small muted">
              {available} question{available === 1 ? '' : 's'} match this filter
              {groups !== null ? ` across ${groups} ${section === 'reading' ? 'text' : 'recording'}${groups === 1 ? '' : 's'}` : ''}.
              {section !== 'language' && ' Whole texts or recordings are used, so the final count may differ slightly.'}
            </div>
          </div>
        </div>
      </div>

      <div className="row between">
        <button type="button" className="btn secondary" onClick={onBack}>
          ← Back
        </button>
        <button
          type="button"
          className="btn primary lg"
          disabled={effectiveCount === 0}
          onClick={() => onStart({ section, levels, count: effectiveCount })}
        >
          Start practice ({effectiveCount})
        </button>
      </div>
    </div>
  );
}
