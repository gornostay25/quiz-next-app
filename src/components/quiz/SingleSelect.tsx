"use client";

import { useState } from "react";
import { ANIMATION_DELAY_MS } from "@/lib/quiz/constants";
import type { Locale, QuestionOption } from "@/lib/quiz/types";
import { colors, selectBorder } from "@/lib/theme/colors";

interface SingleSelectProps {
  options: QuestionOption[];
  locale: Locale;
  layout?: "vertical" | "horizontal_grid";
  selectedValue?: string;
  onSelect: (value: string) => void;
}

export default function SingleSelect({
  options,
  locale,
  layout = "vertical",
  selectedValue,
  onSelect,
}: SingleSelectProps) {
  const [animatingValue, setAnimatingValue] = useState<string | null>(null);

  const handleClick = (value: string) => {
    setAnimatingValue(value);
    setTimeout(() => onSelect(value), ANIMATION_DELAY_MS);
  };

  if (layout === "horizontal_grid") {
    return (
      <div className="grid grid-cols-3 gap-3 w-full">
        {options.map((option) => (
          <button
            type="button"
            key={option.value}
            onClick={() => handleClick(option.value)}
            className={`flex flex-col items-center justify-center gap-3 aspect-square rounded-2xl transition-all duration-200 ${
              animatingValue === option.value ? "scale-95" : "scale-100"
            }`}
            style={{
              backgroundColor: colors.bgMuted,
              border: selectBorder(selectedValue === option.value),
            }}
          >
            {option.emoji && <span className="text-5xl">{option.emoji}</span>}
            <span className="text-white text-base font-medium">
              {option.label[locale]}
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {options.map((option) => (
        <button
          type="button"
          key={option.value}
          onClick={() => handleClick(option.value)}
          className={`w-full text-left rounded-2xl py-5 px-6 text-white text-lg font-medium transition-all duration-200 ${
            animatingValue === option.value ? "scale-[0.98]" : "scale-100"
          }`}
          style={{
            backgroundColor: colors.bgMuted,
            border: selectBorder(selectedValue === option.value),
          }}
        >
          {option.label[locale]}
        </button>
      ))}
    </div>
  );
}
