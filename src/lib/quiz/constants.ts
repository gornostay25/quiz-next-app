import type { QuizState } from "./types";

export const STORAGE_KEY = "holywater_quiz";

export const DEFAULT_QUIZ_STATE: QuizState = {
  language: null,
  answers: {},
  email: "",
  visited: [],
};

export const ANIMATION_DELAY_MS = 300;

export const LOADER_DURATION_MS = 5000;

export const LOADER_TICK_MS = 50;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CSV_FILENAME = "quiz-answers.csv";
