"use client";

import { colors, gradients } from "@/lib/theme/colors";

interface QuizFooterProps {
  label: string;
  disabled: boolean;
  onClick: () => void;
}

export default function QuizFooter({
  label,
  disabled,
  onClick,
}: QuizFooterProps) {
  return (
    <div className="w-full mt-auto pt-6 pb-2">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="w-full py-[18px] rounded-full text-lg font-bold transition-all duration-300"
        style={{
          color: disabled ? colors.textDisabled : colors.text,
          background: disabled ? colors.btnDisabled : gradients.buttonPrimary,
          cursor: disabled ? "not-allowed" : "pointer",
        }}
      >
        {label}
      </button>
    </div>
  );
}
