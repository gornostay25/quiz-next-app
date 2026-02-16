"use client";

import { Check, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRequireEmail } from "@/hooks/useRequireQuiz";
import { downloadCsv } from "@/lib/csv/export";
import { useTranslation } from "@/lib/i18n/useTranslation";
import type { Locale } from "@/lib/quiz/types";
import { colors, gradients } from "@/lib/theme/colors";

export default function ThankYouPage() {
  const router = useRouter();
  const quiz = useRequireEmail();
  const { t } = useTranslation(quiz?.language ?? null);

  if (!quiz) return null;

  const handleDownload = () => {
    downloadCsv(quiz.answers, (quiz.language || "en") as Locale);
  };

  const handleRetake = () => {
    quiz.resetQuiz();
    router.push("/quiz/1");
  };

  return (
    <div className="flex flex-col flex-1 px-4 py-4">
      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        <div className="flex flex-col items-center gap-3">
          <h1
            className="text-4xl text-white text-center"
            style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}
          >
            {t("thankYou.title")}
          </h1>
          <p className="text-base text-white text-center opacity-80">
            {t("thankYou.subtitle")}
          </p>
        </div>

        <div
          className="w-[120px] h-[120px] rounded-full flex items-center justify-center"
          style={{ backgroundColor: colors.successBg }}
        >
          <Check size={56} strokeWidth={4} color={colors.successCheck} />
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 pb-4">
        <button
          type="button"
          onClick={handleDownload}
          className="flex items-center gap-3 text-white text-base hover:opacity-80 transition-opacity"
        >
          <Download size={24} />
          {t("thankYou.download")}
        </button>

        <button
          type="button"
          onClick={handleRetake}
          className="w-full py-[18px] rounded-full text-lg font-bold text-white active:scale-[0.98] transition-all"
          style={{ background: gradients.buttonRetake }}
        >
          {t("thankYou.retake")}
        </button>
      </div>
    </div>
  );
}
