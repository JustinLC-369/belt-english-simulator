import type { OptionIndex, PresentedQuestion, Question } from '../types';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

const FORMAT_HINT: Record<string, string> = {
  'sentence-completion': 'Choose the option that best completes the sentence.',
  'error-identification': 'Identify the segment that contains an error.',
  'best-rewrite': 'Choose the best option.',
  'word-choice': 'Choose the most appropriate word or phrase.',
};

function renderPrompt(prompt: string) {
  const parts = prompt.split('____');
  if (parts.length === 1) return prompt;
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && <span className="blank" aria-label="blank" />}
    </span>
  ));
}

export interface QuestionCardProps {
  number: number;
  total: number;
  question: Question;
  presented: PresentedQuestion;
  selected?: OptionIndex;
  onSelect?: (index: OptionIndex) => void;
  /** When true the correct answer and explanation are shown. */
  revealed: boolean;
  disabled?: boolean;
  /** Show level and topic badges (hidden in exam mode). */
  showMeta?: boolean;
}

export function QuestionCard({
  number,
  total,
  question,
  presented,
  selected,
  onSelect,
  revealed,
  disabled,
  showMeta,
}: QuestionCardProps) {
  const isCorrect = selected !== undefined && selected === presented.answer;
  return (
    <div className="card">
      <div className="question-meta">
        <span className="badge neutral">
          Question {number} of {total}
        </span>
        {showMeta && <span className="badge">{question.level}</span>}
        {showMeta && <span className="badge neutral">{question.topic}</span>}
      </div>
      {question.section === 'language' && question.format && (
        <p className="muted small" style={{ marginBottom: '0.4rem' }}>
          {FORMAT_HINT[question.format]}
        </p>
      )}
      <div className="prompt">{renderPrompt(question.prompt)}</div>
      <div className="options" role="radiogroup" aria-label={`Question ${number}`}>
        {presented.options.map((opt, i) => {
          const idx = i as OptionIndex;
          let cls = 'option';
          if (revealed) {
            if (idx === presented.answer) cls += ' correct';
            else if (idx === selected) cls += ' wrong';
          } else if (idx === selected) {
            cls += ' selected';
          }
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={idx === selected}
              className={cls}
              disabled={disabled || revealed}
              onClick={() => onSelect?.(idx)}
            >
              <span className="letter">{LETTERS[i]}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className={`explanation ${selected === undefined ? '' : isCorrect ? 'good' : 'bad'}`}>
          <div className="row between" style={{ marginBottom: '0.4rem' }}>
            <strong>
              {selected === undefined ? 'Not answered' : isCorrect ? 'Correct' : 'Incorrect'} · Correct answer:{' '}
              {LETTERS[presented.answer]}
            </strong>
            <span className="row" style={{ gap: '0.4rem' }}>
              <span className="badge">{question.level}</span>
              <span className="badge neutral">{question.topic}</span>
            </span>
          </div>
          <div>{question.explanation}</div>
        </div>
      )}
    </div>
  );
}
