"use client";

import { Check } from "lucide-react";
import type { Locale, QuestionOption } from "@/lib/quiz/types";
import { colors, selectBorder } from "@/lib/theme/colors";

interface MultipleSelectProps {
  options: QuestionOption[];
  locale: Locale;
  selectedValues: string[];
  onToggle: (value: string) => void;
}

export default function MultipleSelect({
  options,
  locale,
  selectedValues,
  onToggle,
}: MultipleSelectProps) {
  return (
    <div className="flex flex-col gap-4 w-full">
      {options.map((option) => {
        const isSelected = selectedValues.includes(option.value);
        return (
          <button
            type="button"
            key={option.value}
            onClick={() => onToggle(option.value)}
            className="w-full flex items-center justify-between rounded-2xl py-5 px-6 transition-all duration-200 active:scale-[0.98]"
            style={{
              backgroundColor: colors.bgMuted,
              border: selectBorder(isSelected),
            }}
          >
            <span className="text-white text-lg font-medium">
              {option.label[locale]}
            </span>
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors duration-200"
              style={{
                border: `2px solid ${colors.accent}`,
                backgroundColor: isSelected ? colors.accent : "transparent",
              }}
            >
              {isSelected && <Check size={14} strokeWidth={2} />}
            </div>
          </button>
        );
      })}
    </div>
  );
}
