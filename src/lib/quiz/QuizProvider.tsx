"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  clearQuizState,
  loadQuizState,
  saveQuizState,
} from "@/lib/storage/quizStorage";
import { DEFAULT_QUIZ_STATE } from "./constants";
import type { Locale, QuizState } from "./types";

interface QuizContextValue extends QuizState {
  setLanguage: (locale: Locale) => void;
  setAnswer: (questionId: string, answer: string | string[]) => void;
  setEmail: (email: string) => void;
  resetQuiz: () => void;
  isHydrated: boolean;
}

const QuizContext = createContext<QuizContextValue>({
  ...DEFAULT_QUIZ_STATE,
  setLanguage: () => {},
  setAnswer: () => {},
  setEmail: () => {},
  resetQuiz: () => {},
  isHydrated: false,
});

export function QuizProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<QuizState>(DEFAULT_QUIZ_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = loadQuizState();
    setState(stored);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      saveQuizState(state);
    }
  }, [state, isHydrated]);

  const setLanguage = useCallback((locale: Locale) => {
    setState((prev) => ({ ...prev, language: locale }));
  }, []);

  const setAnswer = useCallback(
    (questionId: string, answer: string | string[]) => {
      setState((prev) => ({
        ...prev,
        answers: { ...prev.answers, [questionId]: answer },
        visited: prev.visited.includes(questionId)
          ? prev.visited
          : [...prev.visited, questionId],
      }));
    },
    [],
  );

  const setEmail = useCallback((email: string) => {
    setState((prev) => ({ ...prev, email }));
  }, []);

  const resetQuiz = useCallback(() => {
    clearQuizState();
    setState({ ...DEFAULT_QUIZ_STATE });
  }, []);

  return (
    <QuizContext
      value={{
        ...state,
        setLanguage,
        setAnswer,
        setEmail,
        resetQuiz,
        isHydrated,
      }}
    >
      {children}
    </QuizContext>
  );
}

export function useQuiz() {
  return useContext(QuizContext);
}
