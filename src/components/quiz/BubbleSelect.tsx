"use client";

import type { Locale, QuestionOption } from "@/lib/quiz/types";
import { colors, selectBorder } from "@/lib/theme/colors";

interface BubbleSelectProps {
  options: QuestionOption[];
  locale: Locale;
  selectedValues: string[];
  maxSelections?: number;
  onToggle: (value: string) => void;
}

export default function BubbleSelect({
  options,
  locale,
  selectedValues,
  maxSelections,
  onToggle,
}: BubbleSelectProps) {
  const handleToggle = (value: string) => {
    if (
      !selectedValues.includes(value) &&
      maxSelections &&
      selectedValues.length >= maxSelections
    ) {
      return;
    }
    onToggle(value);
  };

  return (
    <div className="flex flex-wrap justify-center gap-4 w-full">
      {options.map((option) => {
        const isSelected = selectedValues.includes(option.value);
        return (
          <button
            type="button"
            key={option.value}
            onClick={() => handleToggle(option.value)}
            className="flex flex-col items-center gap-2 transition-all duration-200 active:scale-95"
          >
            <div
              className="w-[100px] h-[100px] rounded-full flex flex-col items-center justify-center gap-1 transition-all duration-200"
              style={{
                backgroundColor: isSelected
                  ? colors.bgSelected
                  : colors.bgMuted,
                border: selectBorder(isSelected),
              }}
            >
              {option.emoji && <span className="text-4xl">{option.emoji}</span>}
            </div>
            <span className="text-white text-[13px] font-medium text-center max-w-[100px]">
              {option.label[locale]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
