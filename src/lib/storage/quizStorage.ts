import { DEFAULT_QUIZ_STATE, STORAGE_KEY } from "@/lib/quiz/constants";
import type { QuizState } from "@/lib/quiz/types";

export function loadQuizState(): QuizState {
  if (typeof window === "undefined") return DEFAULT_QUIZ_STATE;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...DEFAULT_QUIZ_STATE, ...JSON.parse(stored) };
    }
  } catch {
    // Corrupted data — fall back to defaults
  }
  return DEFAULT_QUIZ_STATE;
}

export function saveQuizState(state: QuizState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable
  }
}

export function clearQuizState(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
