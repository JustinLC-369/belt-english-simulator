import type { CEFRLevel, ListeningScript, Question, ReadingPassage, Section } from '../types';
import { languageKnowledgeA } from './languageKnowledgeA';
import { languageKnowledgeB } from './languageKnowledgeB';
import { readingPassages as readingData } from './reading';
import { listeningA } from './listeningA';
import { listeningB } from './listeningB';

export const languageQuestions: Question[] = [...languageKnowledgeA, ...languageKnowledgeB];
export const readingPassages: ReadingPassage[] = readingData;
export const listeningScripts: ListeningScript[] = [...listeningA, ...listeningB];

export const readingQuestions: Question[] = readingPassages.flatMap((p) => p.questions);
export const listeningQuestions: Question[] = listeningScripts.flatMap((s) => s.questions);

export const allQuestions: Question[] = [...languageQuestions, ...readingQuestions, ...listeningQuestions];

export const questionById: Map<string, Question> = new Map(allQuestions.map((q) => [q.id, q]));
export const passageById: Map<string, ReadingPassage> = new Map(readingPassages.map((p) => [p.id, p]));
export const scriptById: Map<string, ListeningScript> = new Map(listeningScripts.map((s) => [s.id, s]));

export function getQuestion(id: string): Question | undefined {
  return questionById.get(id);
}

export function questionsForSection(section: Section): Question[] {
  switch (section) {
    case 'language':
      return languageQuestions;
    case 'reading':
      return readingQuestions;
    case 'listening':
      return listeningQuestions;
  }
}

export function countByLevel(questions: Question[]): Record<CEFRLevel, number> {
  const counts = { A1: 0, A2: 0, B1: 0, 'B1+': 0, B2: 0, 'B2+': 0, C1: 0, C2: 0 } as Record<CEFRLevel, number>;
  for (const q of questions) counts[q.level] += 1;
  return counts;
}

export const bankStats = {
  total: allQuestions.length,
  language: languageQuestions.length,
  reading: readingQuestions.length,
  listening: listeningQuestions.length,
  passages: readingPassages.length,
  scripts: listeningScripts.length,
};
