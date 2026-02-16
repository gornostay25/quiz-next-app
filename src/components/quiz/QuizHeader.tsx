"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { getPreviousQuestionId } from "@/lib/quiz/getNextQuestion";
import { TOTAL_QUESTIONS } from "@/lib/quiz/questions";
import { colors, gradients } from "@/lib/theme/colors";

interface QuizHeaderProps {
  currentQuestionId: string;
  currentIndex: number;
  showBackButton?: boolean;
}

export default function QuizHeader({
  currentQuestionId,
  currentIndex,
  showBackButton = false,
}: QuizHeaderProps) {
  const router = useRouter();
  const progress = ((currentIndex + 1) / TOTAL_QUESTIONS) * 100;

  const handleBack = () => {
    const prevId = getPreviousQuestionId(currentQuestionId);
    if (prevId) {
      router.push(`/quiz/${prevId}`);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between h-10">
        <div className="w-10 flex items-center justify-center">
          {showBackButton && (
            <button
              type="button"
              onClick={handleBack}
              className="text-white p-2 -ml-2 active:opacity-70 transition-opacity"
              aria-label="Go back"
            >
              <ChevronLeft size={24} />
            </button>
          )}
        </div>

        <span className="text-white text-base font-bold">
          {currentIndex + 1}/{TOTAL_QUESTIONS}
        </span>
      </div>

      <div
        className="w-full h-1 rounded-full"
        style={{ backgroundColor: colors.bgMuted }}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%`, background: gradients.progressBar }}
        />
      </div>
    </div>
  );
}
