"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useQuiz } from "@/lib/quiz/QuizProvider";

/**
 * Guard hook that redirects to /quiz/1 if language is not set.
 * Returns the quiz context only after hydration; `null` while loading.
 */
export function useRequireLanguage() {
  const router = useRouter();
  const quiz = useQuiz();

  useEffect(() => {
    if (quiz.isHydrated && !quiz.language) {
      router.replace("/quiz/1");
    }
  }, [quiz.isHydrated, quiz.language, router]);

  return quiz.isHydrated ? quiz : null;
}

/**
 * Guard hook that redirects to /email if email is not set.
 */
export function useRequireEmail() {
  const router = useRouter();
  const quiz = useQuiz();

  useEffect(() => {
    if (quiz.isHydrated && !quiz.email) {
      router.replace("/email");
    }
  }, [quiz.isHydrated, quiz.email, router]);

  return quiz.isHydrated ? quiz : null;
}
