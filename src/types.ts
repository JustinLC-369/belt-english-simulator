/**
 * Shared data contracts for the BELT English Assessment Simulator.
 * Every question in the bank, every exam attempt and every result derives from these types.
 */

export type Section = 'language' | 'reading' | 'listening';

export const SECTIONS: Section[] = ['language', 'reading', 'listening'];

export const SECTION_LABELS: Record<Section, string> = {
  language: 'Language Knowledge',
  reading: 'Reading Comprehension',
  listening: 'Listening Comprehension',
};

/** Questions per section in a full exam simulation. */
export const EXAM_QUESTION_COUNTS: Record<Section, number> = {
  language: 50,
  reading: 20,
  listening: 30,
};

/** Seconds allowed per section in a full exam simulation (20 minutes each). */
export const EXAM_SECTION_SECONDS: Record<Section, number> = {
  language: 20 * 60,
  reading: 20 * 60,
  listening: 20 * 60,
};

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B1+' | 'B2' | 'B2+' | 'C1' | 'C2';

export const CEFR_LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B1+', 'B2', 'B2+', 'C1', 'C2'];

export const CEFR_DESCRIPTIONS: Record<CEFRLevel, string> = {
  A1: 'Beginner',
  A2: 'Elementary',
  B1: 'Intermediate',
  'B1+': 'Upper Intermediate',
  B2: 'Upper Intermediate',
  'B2+': 'Advanced Intermediate',
  C1: 'Advanced',
  C2: 'Proficient',
};

export type OptionIndex = 0 | 1 | 2 | 3;

/** Grammar / vocabulary areas tested in Section 1. Use these exact strings in the bank. */
export const LANGUAGE_TOPICS = [
  'Present, past and future tenses',
  'Present perfect and past perfect',
  'Conditionals',
  'Mixed conditionals',
  'Passive voice',
  'Reported speech',
  'Modal verbs',
  'Phrasal verbs',
  'Prepositions',
  'Articles and determiners',
  'Gerunds and infinitives',
  'Relative clauses',
  'Subject-verb agreement',
  'Advanced sentence structures',
  'Inversion',
  'Word formation',
  'Collocations',
  'Business vocabulary',
  'Connectors and linking words',
] as const;

export type LanguageTopic = (typeof LANGUAGE_TOPICS)[number];

/** Presentation format of a Section 1 item. */
export type LanguageFormat =
  | 'sentence-completion' // gap fill: pick the word/phrase that completes the sentence
  | 'error-identification' // pick the labelled segment (A-D) that contains the error; options are NOT shuffled
  | 'best-rewrite' // pick the sentence that best rewrites/transforms the given one
  | 'word-choice'; // pick the correct word form / collocation / vocabulary item

/** Reading sub-skills tested in Section 2. */
export const READING_SKILLS = [
  'Main idea',
  'Specific detail',
  'Inference',
  "Author's purpose",
  'Vocabulary in context',
  'Conclusion',
  'Paraphrase',
  'Tone and attitude',
] as const;

export type ReadingSkill = (typeof READING_SKILLS)[number];

/** Listening sub-skills tested in Section 3. */
export const LISTENING_SKILLS = [
  'Gist',
  'Specific detail',
  'Inference',
  "Speaker's attitude",
  'Purpose and function',
  'Numbers and facts',
  'Next action',
] as const;

export type ListeningSkill = (typeof LISTENING_SKILLS)[number];

export interface Question {
  /** Globally unique, stable id, e.g. "lk-001", "rd-03-2", "ls-12-1". */
  id: string;
  section: Section;
  level: CEFRLevel;
  /** For language: a LanguageTopic. For reading: a ReadingSkill. For listening: a ListeningSkill. */
  topic: string;
  /** Only for language questions. */
  format?: LanguageFormat;
  /** The question stem. For gap fills use "____" (four underscores) as the blank. */
  prompt: string;
  /** Exactly four options, all distinct. */
  options: [string, string, string, string];
  /** Index of the correct option in `options`. */
  answer: OptionIndex;
  /** Detailed explanation shown in practice mode and in the results review. */
  explanation: string;
  /** Set to false when option order is meaningful (e.g. labelled parts A-D). Defaults to true. */
  shuffleOptions?: boolean;
  /** For reading/listening questions: the id of the passage or script they belong to. */
  groupId?: string;
}

export type ReadingGenre =
  | 'Business email'
  | 'Corporate announcement'
  | 'Business report'
  | 'Technology and innovation'
  | 'Workplace situation'
  | 'Project management'
  | 'General interest article'
  | 'Customer service'
  | 'Data analysis and business performance';

export interface ReadingPassage {
  /** e.g. "rd-01" */
  id: string;
  title: string;
  genre: ReadingGenre;
  level: CEFRLevel;
  /** Paragraphs of the text. Rendered in order. Approx. 120-450 words in total depending on level. */
  paragraphs: string[];
  /** 3 to 6 questions, each with section 'reading' and groupId equal to the passage id. */
  questions: Question[];
}

/** Voice profile requested for a speaker. The app maps it to the best available browser voice. */
export type VoiceProfile = 'us-male' | 'us-female' | 'uk-male' | 'uk-female';

export type ListeningType =
  | 'Conversation between colleagues'
  | 'Corporate meeting'
  | 'Phone call'
  | 'Results presentation'
  | 'Announcement'
  | 'Everyday conversation'
  | 'Interview'
  | 'Instructions'
  | 'Project report and discussion';

export interface ScriptLine {
  /** Display name used in the transcript, e.g. "Laura" or "Narrator". */
  speaker: string;
  voice: VoiceProfile;
  text: string;
}

export interface ListeningScript {
  /** e.g. "ls-01" */
  id: string;
  title: string;
  type: ListeningType;
  level: CEFRLevel;
  /** Speech rate multiplier for the whole script, 0.9 (slower, lower levels) to 1.1 (faster, C1/C2). */
  rate: number;
  /** One short context line shown BEFORE listening, e.g. "You will hear two colleagues discussing a deadline." */
  context: string;
  lines: ScriptLine[];
  /** 2 to 5 questions, each with section 'listening' and groupId equal to the script id. */
  questions: Question[];
}

/* ------------------------------------------------------------------ */
/* Attempts and results                                                */
/* ------------------------------------------------------------------ */

export type Mode = 'exam' | 'practice' | 'mistakes';

/** A question as presented in an attempt: options may have been shuffled. */
export interface PresentedQuestion {
  questionId: string;
  section: Section;
  groupId?: string;
  /** Options in the order shown to the candidate. */
  options: [string, string, string, string];
  /** Index of the correct option within `options` (after shuffling). */
  answer: OptionIndex;
}

export interface SectionRun {
  section: Section;
  questions: PresentedQuestion[];
  /** Candidate answers keyed by questionId; undefined means unanswered. */
  responses: Record<string, OptionIndex | undefined>;
  /** Epoch ms when the candidate started the section. */
  startedAt?: number;
  /** Epoch ms when the section was finished (manually or by timeout). */
  finishedAt?: number;
  timeLimitSeconds: number;
  /** Audio plays used per groupId (listening only). */
  playsUsed: Record<string, number>;
}

export interface Attempt {
  id: string;
  mode: Mode;
  createdAt: number;
  completedAt?: number;
  sections: SectionRun[];
  settings: {
    maxAudioPlays: number;
  };
}

export interface QuestionResult {
  questionId: string;
  section: Section;
  level: CEFRLevel;
  topic: string;
  selected?: OptionIndex;
  correct: OptionIndex;
  isCorrect: boolean;
  answered: boolean;
}

export interface SectionScore {
  section: Section;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  percent: number;
  timeSpentSeconds: number;
}

export interface LevelScore {
  level: CEFRLevel;
  total: number;
  correct: number;
  percent: number;
}

export interface TopicScore {
  topic: string;
  section: Section;
  total: number;
  correct: number;
  percent: number;
}

export interface AttemptResult {
  attemptId: string;
  mode: Mode;
  completedAt: number;
  overallPercent: number;
  totalQuestions: number;
  totalCorrect: number;
  totalIncorrect: number;
  totalUnanswered: number;
  estimatedLevel: CEFRLevel;
  sections: SectionScore[];
  levels: LevelScore[];
  topics: TopicScore[];
  strengths: TopicScore[];
  weaknesses: TopicScore[];
  recommendations: string[];
  questions: QuestionResult[];
}
