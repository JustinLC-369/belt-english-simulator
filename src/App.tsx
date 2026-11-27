import { useCallback, useEffect, useMemo, useState } from 'react';
import { ExamFlow } from './components/ExamFlow';
import { History } from './components/History';
import { MistakeReview } from './components/MistakeReview';
import { PracticeFlow } from './components/PracticeFlow';
import { PracticeSetup } from './components/PracticeSetup';
import { Results } from './components/Results';
import { Welcome } from './components/Welcome';
import { VoiceProvider } from './context/VoiceContext';
import { buildAttemptFromQuestions, buildExamAttempt, buildPracticeAttempt } from './lib/selection';
import {
  clearAllData,
  deleteAttempt,
  deriveMistakes,
  loadAttempts,
  loadInProgress,
  loadSettings,
  saveAttempt,
  saveInProgress,
  saveSettings,
  type Settings,
} from './lib/storage';
import type { Attempt, CEFRLevel, Question, Section } from './types';

type View =
  | { name: 'home' }
  | { name: 'exam'; attempt: Attempt }
  | { name: 'practice-setup' }
  | { name: 'practice'; attempt: Attempt }
  | { name: 'mistakes' }
  | { name: 'results'; attempt: Attempt }
  | { name: 'history' };

export default function App() {
  const [view, setView] = useState<View>({ name: 'home' });
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const [attempts, setAttempts] = useState<Attempt[]>(() => loadAttempts());
  const [inProgress, setInProgress] = useState<Attempt | null>(() => loadInProgress());

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const openMistakes = useMemo(() => deriveMistakes(attempts).filter((m) => m.currentlyWrong).length, [attempts]);

  const goHome = useCallback(() => {
    window.scrollTo({ top: 0 });
    setView({ name: 'home' });
  }, []);

  const startExam = () => {
    const attempt = buildExamAttempt(attempts, settings);
    setInProgress(attempt);
    saveInProgress(attempt);
    setView({ name: 'exam', attempt });
    window.scrollTo({ top: 0 });
  };

  const updateExam = (attempt: Attempt) => {
    setInProgress(attempt);
    saveInProgress(attempt);
    setView({ name: 'exam', attempt });
  };

  const completeAttempt = (attempt: Attempt) => {
    const list = saveAttempt(attempt);
    setAttempts(list);
    if (attempt.mode === 'exam') {
      setInProgress(null);
      saveInProgress(null);
    }
    window.scrollTo({ top: 0 });
    setView({ name: 'results', attempt });
  };

  const discardInProgress = () => {
    setInProgress(null);
    saveInProgress(null);
    goHome();
  };

  const startPractice = (config: { section: Section; levels: CEFRLevel[]; count: number }) => {
    const attempt = buildPracticeAttempt(config, settings);
    window.scrollTo({ top: 0 });
    setView({ name: 'practice', attempt });
  };

  const startQuestionPractice = (questions: Question[]) => {
    const attempt = buildAttemptFromQuestions(questions, 'mistakes', settings);
    window.scrollTo({ top: 0 });
    setView({ name: 'practice', attempt });
  };

  const nav = (name: 'home' | 'history' | 'mistakes' | 'practice-setup') => {
    window.scrollTo({ top: 0 });
    setView({ name } as View);
  };

  const inFlow = view.name === 'exam' || view.name === 'practice';

  return (
    <VoiceProvider>
      <div className="app">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark">BELT</div>
            <div>
              English Assessment Simulator
              <small>Unofficial practice tool · not affiliated with any test provider</small>
            </div>
          </div>
          {!inFlow && (
            <nav aria-label="Main">
              <button type="button" className={view.name === 'home' ? 'active' : ''} onClick={() => nav('home')}>
                Home
              </button>
              <button type="button" className={view.name === 'mistakes' ? 'active' : ''} onClick={() => nav('mistakes')}>
                Mistakes{openMistakes > 0 ? ` (${openMistakes})` : ''}
              </button>
              <button type="button" className={view.name === 'history' ? 'active' : ''} onClick={() => nav('history')}>
                History
              </button>
            </nav>
          )}
        </header>

        <main className="main">
          {view.name === 'home' && (
            <Welcome
              settings={settings}
              onSettings={setSettings}
              inProgress={inProgress}
              onResume={() => inProgress && setView({ name: 'exam', attempt: inProgress })}
              onDiscardInProgress={discardInProgress}
              onStartExam={startExam}
              onPractice={() => nav('practice-setup')}
              onMistakes={() => nav('mistakes')}
              onHistory={() => nav('history')}
              openMistakes={openMistakes}
              completedAttempts={attempts.filter((a) => a.completedAt).length}
            />
          )}

          {view.name === 'exam' && (
            <ExamFlow
              attempt={view.attempt}
              settings={settings}
              onUpdate={updateExam}
              onComplete={completeAttempt}
              onAbandon={discardInProgress}
              onExit={goHome}
            />
          )}

          {view.name === 'practice-setup' && <PracticeSetup onStart={startPractice} onBack={goHome} />}

          {view.name === 'practice' && (
            <PracticeFlow
              attempt={view.attempt}
              settings={settings}
              onUpdate={(attempt) => setView({ name: 'practice', attempt })}
              onComplete={completeAttempt}
              onAbandon={goHome}
            />
          )}

          {view.name === 'mistakes' && (
            <MistakeReview
              attempts={attempts}
              settings={settings}
              onStart={(attempt) => {
                window.scrollTo({ top: 0 });
                setView({ name: 'practice', attempt });
              }}
              onBack={goHome}
            />
          )}

          {view.name === 'results' && (
            <Results attempt={view.attempt} onHome={goHome} onPracticeQuestions={startQuestionPractice} />
          )}

          {view.name === 'history' && (
            <History
              attempts={attempts}
              onView={(attempt) => {
                window.scrollTo({ top: 0 });
                setView({ name: 'results', attempt });
              }}
              onDelete={(id) => setAttempts(deleteAttempt(id))}
              onClearAll={() => {
                clearAllData();
                setAttempts([]);
                setInProgress(null);
              }}
              onBack={goHome}
            />
          )}
        </main>

        <footer className="footer">
          BELT English Assessment Simulator is an independent, unofficial study tool. It is not affiliated with,
          endorsed by or connected to Idioma Internacional, CINDE, Procter &amp; Gamble or any other organisation. All
          questions, texts and recordings are original practice material; CEFR estimates are orientative only. Your data
          is stored locally in this browser.
        </footer>
      </div>
    </VoiceProvider>
  );
}
