import { bankStats } from '../data';
import type { Settings } from '../lib/storage';
import { EXAM_QUESTION_COUNTS, SECTION_LABELS, SECTIONS, type Attempt } from '../types';

export interface WelcomeProps {
  settings: Settings;
  onSettings: (settings: Settings) => void;
  inProgress: Attempt | null;
  onResume: () => void;
  onDiscardInProgress: () => void;
  onStartExam: () => void;
  onPractice: () => void;
  onMistakes: () => void;
  onHistory: () => void;
  openMistakes: number;
  completedAttempts: number;
}

export function Welcome({
  settings,
  onSettings,
  inProgress,
  onResume,
  onDiscardInProgress,
  onStartExam,
  onPractice,
  onMistakes,
  onHistory,
  openMistakes,
  completedAttempts,
}: WelcomeProps) {
  const inProgressSection = inProgress?.sections.find((s) => !s.finishedAt);
  return (
    <div className="stack">
      <section className="hero">
        <span className="badge">Independent &amp; unofficial practice tool</span>
        <h1>BELT English Assessment Simulator</h1>
        <p>
          A rigorous practice environment inspired by the public structure of the Business English Level Test used in
          corporate recruitment in Costa Rica: 100 questions, three timed sections, business-focused content from A1 to
          C2 with an emphasis on B2–C2. Not affiliated with, endorsed by or representative of any test provider or
          employer.
        </p>
        <div className="row" style={{ marginTop: '1rem' }}>
          <button type="button" className="btn primary lg" onClick={onStartExam} disabled={Boolean(inProgress)}>
            Start full exam simulation
          </button>
          <button type="button" className="btn secondary lg" onClick={onPractice}>
            Practice mode
          </button>
        </div>
      </section>

      {inProgress && (
        <div className="card" style={{ borderColor: '#b7c7f0' }}>
          <div className="row between">
            <div>
              <strong>You have an exam in progress.</strong>
              <div className="small muted">
                Started {new Date(inProgress.createdAt).toLocaleString()}
                {inProgressSection ? ` · next: ${SECTION_LABELS[inProgressSection.section]}` : ''}. Section timers keep
                running while you are away.
              </div>
            </div>
            <div className="row">
              <button type="button" className="btn primary" onClick={onResume}>
                Resume exam
              </button>
              <button type="button" className="btn danger sm" onClick={onDiscardInProgress}>
                Discard
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid cols-3">
        <div className="card mode-card">
          <h3>
            <span className="mode-icon">1</span> Full Exam Simulation
          </h3>
          <p className="muted">
            100 questions in 60 minutes: Language Knowledge (50), Reading (20) and Listening (30), each with its own
            20-minute timer. No hints, no explanations and no answers until you finish. When a section&apos;s time runs
            out, your answers are saved and the exam moves on automatically.
          </p>
          <button type="button" className="btn primary" onClick={onStartExam} disabled={Boolean(inProgress)}>
            Start exam
          </button>
        </div>
        <div className="card mode-card">
          <h3>
            <span className="mode-icon">2</span> Practice Mode
          </h3>
          <p className="muted">
            Choose a section, the CEFR levels and the number of questions. See the correct answer, a detailed explanation
            and the listening transcript immediately after each answer.
          </p>
          <button type="button" className="btn secondary" onClick={onPractice}>
            Set up practice
          </button>
        </div>
        <div className="card mode-card">
          <h3>
            <span className="mode-icon">3</span> Mistake Review
          </h3>
          <p className="muted">
            Re-attempt the questions you got wrong, grouped by grammar topic and skill, or generate new exercises that
            target your weakest areas.
          </p>
          <button type="button" className="btn secondary" onClick={onMistakes}>
            Review mistakes {openMistakes > 0 ? `(${openMistakes})` : ''}
          </button>
        </div>
      </div>

      <div className="grid cols-2">
        <div className="card">
          <h3>Exam structure</h3>
          <table className="history">
            <thead>
              <tr>
                <th>Section</th>
                <th>Questions</th>
                <th>Time</th>
                <th>Format</th>
              </tr>
            </thead>
            <tbody>
              {SECTIONS.map((s) => (
                <tr key={s}>
                  <td>{SECTION_LABELS[s]}</td>
                  <td>{EXAM_QUESTION_COUNTS[s]}</td>
                  <td>20 min</td>
                  <td>
                    {s === 'language' && 'Multiple choice, 4 options'}
                    {s === 'reading' && 'Texts + multiple choice'}
                    {s === 'listening' && 'Audio + multiple choice'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="stats" style={{ marginTop: '1rem' }}>
            <div className="stat">
              <div className="value">{bankStats.total}</div>
              <div className="label">Questions in bank</div>
            </div>
            <div className="stat">
              <div className="value">{bankStats.passages}</div>
              <div className="label">Reading texts</div>
            </div>
            <div className="stat">
              <div className="value">{bankStats.scripts}</div>
              <div className="label">Listening recordings</div>
            </div>
            <div className="stat">
              <div className="value">{completedAttempts}</div>
              <div className="label">Completed attempts</div>
            </div>
          </div>
          <div className="row" style={{ marginTop: '0.75rem' }}>
            <button type="button" className="btn ghost sm" onClick={onHistory}>
              View history and past results →
            </button>
          </div>
        </div>

        <div className="card">
          <h3>Settings</h3>
          <div className="stack">
            <div className="field">
              <label htmlFor="maxPlays">Maximum plays per listening recording</label>
              <select
                id="maxPlays"
                value={settings.maxAudioPlays}
                onChange={(e) => onSettings({ ...settings, maxAudioPlays: Number(e.target.value) })}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'play' : 'plays'}
                  </option>
                ))}
              </select>
              <div className="small muted">Applies to exams and to practice until a question is revealed.</div>
            </div>
            <div className="field">
              <label htmlFor="rate">Speech speed</label>
              <select
                id="rate"
                value={settings.speechRateMultiplier}
                onChange={(e) => onSettings({ ...settings, speechRateMultiplier: Number(e.target.value) })}
              >
                <option value={0.85}>Slower (0.85×)</option>
                <option value={1}>Natural (1×)</option>
                <option value={1.15}>Faster (1.15×)</option>
              </select>
              <div className="small muted">
                Each recording already has its own natural speed by level; this multiplier is applied on top.
              </div>
            </div>
            <div className="notice small">
              Audio is generated in your browser with the Web Speech API using the English voices installed on your
              device (US and UK where available). No account, API key or internet service is required.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
