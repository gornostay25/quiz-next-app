import { CSV_FILENAME } from "@/lib/quiz/constants";
import { questions } from "@/lib/quiz/questions";
import type { Locale } from "@/lib/quiz/types";

function escapeCsv(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function resolveOptionLabel(
  options: { value: string; label: Record<Locale, string> }[],
  value: string,
  locale: Locale,
): string {
  const opt = options.find((o) => o.value === value);
  return opt ? opt.label[locale] : value;
}

export function generateCsv(
  answers: Record<string, string | string[]>,
  locale: Locale,
): string {
  const header = "order,title,type,answer";
  const rows = questions.map((q) => {
    const answer = answers[q.id];
    let answerStr = "";

    if (Array.isArray(answer)) {
      answerStr = answer
        .map((v) => resolveOptionLabel(q.options, v, locale))
        .join("; ");
    } else if (answer) {
      answerStr = resolveOptionLabel(q.options, answer, locale);
    }

    return [
      q.order.toString(),
      escapeCsv(q.title[locale]),
      q.type,
      escapeCsv(answerStr),
    ].join(",");
  });

  return [header, ...rows].join("\n");
}

export function downloadCsv(
  answers: Record<string, string | string[]>,
  locale: Locale,
): void {
  const csv = generateCsv(answers, locale);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = CSV_FILENAME;
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 100);
}
