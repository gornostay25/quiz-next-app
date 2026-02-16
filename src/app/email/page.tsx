"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import QuizFooter from "@/components/quiz/QuizFooter";
import { useRequireLanguage } from "@/hooks/useRequireQuiz";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { EMAIL_REGEX } from "@/lib/quiz/constants";
import { colors } from "@/lib/theme/colors";

export default function EmailPage() {
  const router = useRouter();
  const quiz = useRequireLanguage();
  const { t } = useTranslation(quiz?.language ?? null);

  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [focused, setFocused] = useState(false);

  if (!quiz) return null;

  const isValid = EMAIL_REGEX.test(email);
  const showError = touched && !isValid && email.length > 0;

  const handleSubmit = () => {
    if (isValid) {
      quiz.setEmail(email);
      router.push("/thank-you");
    }
  };

  const getBorderStyle = () => {
    if (showError) return `2px solid ${colors.error}`;
    if (focused) return `2px solid ${colors.accent}`;
    return `1px solid ${colors.inputBorder}`;
  };

  return (
    <div className="flex flex-col flex-1 px-4 py-4">
      <div className="flex-1 flex flex-col items-center pt-16 gap-2">
        <h1 className="text-[32px] font-bold text-white text-center">
          {t("email.title")}
        </h1>
        <p
          className="text-base text-center mb-8"
          style={{ color: colors.textMuted }}
        >
          {t("email.subtitle")}
        </p>

        <div className="w-full flex flex-col gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => {
              setTouched(true);
              setFocused(false);
            }}
            onFocus={() => setFocused(true)}
            onKeyDown={(e) => e.key === "Enter" && isValid && handleSubmit()}
            placeholder={t("email.placeholder")}
            className="w-full rounded-2xl py-5 px-6 text-base text-white transition-all duration-200"
            style={{
              backgroundColor: colors.bgMuted,
              border: getBorderStyle(),
            }}
          />
          {showError && (
            <p className="text-sm px-2" style={{ color: colors.error }}>
              {t("email.error")}
            </p>
          )}
        </div>

        <p
          className="text-sm text-center mt-6 leading-relaxed"
          style={{ color: colors.textMuted }}
        >
          {t("email.legal")}{" "}
          <Link
            href="#privacy-policy"
            className="underline"
            style={{ color: colors.accent }}
          >
            {t("email.privacyPolicy")}
          </Link>{" "}
          {t("email.and")}{" "}
          <Link
            href="#terms-of-use"
            className="underline"
            style={{ color: colors.accent }}
          >
            {t("email.termsOfUse")}
          </Link>
        </p>
      </div>

      <QuizFooter
        label={t("quiz.next")}
        disabled={!isValid}
        onClick={handleSubmit}
      />
    </div>
  );
}
