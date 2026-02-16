export type Locale = "en" | "fr" | "de" | "es";

export type QuestionType = "single-select" | "multiple-select";

export type OptionLayout = "vertical" | "horizontal_grid" | "wrap_grid";

export interface QuestionOption {
  value: string;
  label: Record<Locale, string>;
  emoji?: string;
}

export interface HighlightedWord {
  word: string;
  color: string;
}

export interface Question {
  id: string;
  order: number;
  type: QuestionType;
  layout?: OptionLayout;
  maxSelections?: number;
  title: Record<Locale, string>;
  subtitle?: Record<Locale, string>;
  highlightedWords?: HighlightedWord[];

  options: QuestionOption[];
  getOptions?: (answers: Record<string, string | string[]>) => QuestionOption[];
}

export interface QuizState {
  language: Locale | null;
  answers: Record<string, string | string[]>;
  email: string;
  visited: string[];
}
