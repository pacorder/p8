
export type Language = 'en' | 'es';

export interface Principle {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Domain {
  id: string;
  title: string;
  description: string;
  subtopics: string[];
  icon: string;
  category: 'people' | 'process' | 'business';
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
}

export interface Question {
  id: string;
  category: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface AppContent {
  nav: {
    home: string;
    domains: string;
    quizzes: string;
    language: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  principlesTitle: string;
  domainsTitle: string;
  focusAreasTitle: string;
  quiz: {
    selectCategory: string;
    start: string;
    next: string;
    finish: string;
    score: string;
    restart: string;
  };
}
