"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import BubbleSelect from "@/components/quiz/BubbleSelect";
import MultipleSelect from "@/components/quiz/MultipleSelect";
import QuestionTitle from "@/components/quiz/QuestionTitle";
import QuizFooter from "@/components/quiz/QuizFooter";
import QuizHeader from "@/components/quiz/QuizHeader";
import SingleSelect from "@/components/quiz/SingleSelect";
import { useTranslation } from "@/lib/i18n/useTranslation";
import {
  getNextQuestionId,
  getQuestionIndex,
} from "@/lib/quiz/getNextQuestion";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { getQuestionById } from "@/lib/quiz/questions";
import type { Locale } from "@/lib/quiz/types";

export default function QuizPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const quiz = useQuiz();
  const { id } = params;
  const { t } = useTranslation(quiz.language);

  const question = getQuestionById(id);
  const questionIndex = getQuestionIndex(id);

  const [multiSelected, setMultiSelected] = useState<string[]>([]);

  useEffect(() => {
    if (question?.type === "multiple-select" && quiz.answers[id]) {
      const prev = quiz.answers[id];
      setMultiSelected(Array.isArray(prev) ? prev : [prev]);
    } else {
      setMultiSelected([]);
    }
  }, [id, question?.type, quiz.answers]);

  useEffect(() => {
    if (quiz.isHydrated && id !== "1" && !quiz.language) {
      router.replace("/quiz/1");
    }
  }, [quiz.isHydrated, quiz.language, id, router]);

  if (!question || !quiz.isHydrated) return null;

  const locale: Locale = quiz.language || "en";
  const options = question.getOptions
    ? question.getOptions(quiz.answers)
    : question.options;

  const navigateNext = () => {
    const nextId = getNextQuestionId(id);
    router.push(nextId ? `/quiz/${nextId}` : "/loader");
  };

  const handleSingleSelect = (value: string) => {
    if (id === "1") quiz.setLanguage(value as Locale);
    quiz.setAnswer(id, value);
    navigateNext();
  };

  const handleMultiToggle = (value: string) => {
    setMultiSelected((prev) => {
      if (prev.includes(value)) return prev.filter((v) => v !== value);
      if (question.maxSelections && prev.length >= question.maxSelections)
        return prev;
      return [...prev, value];
    });
  };

  const handleMultiNext = () => {
    quiz.setAnswer(id, multiSelected);
    navigateNext();
  };

  return (
    <div className="flex flex-col flex-1 px-4 py-4 gap-8">
      <QuizHeader
        currentQuestionId={id}
        currentIndex={questionIndex}
        showBackButton={id !== "1"}
      />

      <QuestionTitle
        title={question.title[locale]}
        subtitle={question.subtitle?.[locale]}
        highlightedWords={question.highlightedWords}
      />

      <div className="flex-1 flex flex-col">
        {question.type === "single-select" && (
          <SingleSelect
            options={options}
            locale={locale}
            layout={question.layout as "vertical" | "horizontal_grid"}
            selectedValue={quiz.answers[id] as string}
            onSelect={handleSingleSelect}
          />
        )}

        {question.type === "multiple-select" &&
          question.layout === "wrap_grid" && (
            <BubbleSelect
              options={options}
              locale={locale}
              selectedValues={multiSelected}
              maxSelections={question.maxSelections}
              onToggle={handleMultiToggle}
            />
          )}

        {question.type === "multiple-select" &&
          question.layout !== "wrap_grid" && (
            <MultipleSelect
              options={options}
              locale={locale}
              selectedValues={multiSelected}
              onToggle={handleMultiToggle}
            />
          )}
      </div>

      {question.type === "multiple-select" && (
        <QuizFooter
          label={t("quiz.next")}
          disabled={multiSelected.length === 0}
          onClick={handleMultiNext}
        />
      )}
    </div>
  );
}
