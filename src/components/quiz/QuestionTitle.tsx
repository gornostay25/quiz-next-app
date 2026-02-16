import type { ReactNode } from "react";
import type { HighlightedWord } from "@/lib/quiz/types";
import { colors } from "@/lib/theme/colors";

interface QuestionTitleProps {
  title: string;
  subtitle?: string;
  highlightedWords?: HighlightedWord[];
}

function renderHighlightedTitle(
  text: string,
  highlights?: HighlightedWord[],
): ReactNode {
  if (!highlights || highlights.length === 0) return text;

  const parts: ReactNode[] = [];
  let remaining = text;
  let keyCounter = 0;

  for (const hl of highlights) {
    const index = remaining.toLowerCase().indexOf(hl.word.toLowerCase());
    if (index !== -1) {
      if (index > 0) parts.push(remaining.substring(0, index));
      parts.push(
        <span key={keyCounter++} style={{ color: hl.color }}>
          {remaining.substring(index, index + hl.word.length)}
        </span>,
      );
      remaining = remaining.substring(index + hl.word.length);
    }
  }

  if (remaining) parts.push(remaining);
  return parts;
}

export default function QuestionTitle({
  title,
  subtitle,
  highlightedWords,
}: QuestionTitleProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h1 className="text-[28px] font-bold text-white leading-[1.3]">
        {renderHighlightedTitle(title, highlightedWords)}
      </h1>
      {subtitle && (
        <p className="text-base" style={{ color: colors.textMuted }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
