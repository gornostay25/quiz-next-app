"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import CircularProgress from "@/components/ui/CircularProgress";
import { useRequireLanguage } from "@/hooks/useRequireQuiz";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { colors } from "@/lib/theme/colors";

export default function LoaderPage() {
  const router = useRouter();
  const quiz = useRequireLanguage();
  const { t } = useTranslation(quiz?.language ?? null);

  const handleComplete = useCallback(() => {
    router.push("/email");
  }, [router]);

  if (!quiz) return null;

  return (
    <div className="flex flex-col flex-1 px-4 py-4">
      <div className="flex-1 flex flex-col items-center justify-center gap-10">
        <CircularProgress onComplete={handleComplete} />
        <p className="text-xl text-center" style={{ color: colors.textMuted }}>
          {t("loader.status")}
        </p>
      </div>
    </div>
  );
}
