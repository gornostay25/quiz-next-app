import type { Locale } from "@/lib/quiz/types";
import { translations } from "./translations";

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const result = path
    .split(".")
    .reduce<unknown>(
      (acc, key) =>
        acc && typeof acc === "object"
          ? (acc as Record<string, unknown>)[key]
          : undefined,
      obj,
    );
  return typeof result === "string" ? result : path;
}

export function useTranslation(locale: Locale | null) {
  const lang = locale || "en";
  const dict = translations[lang];

  function t(key: string): string {
    return getNestedValue(dict as unknown as Record<string, unknown>, key);
  }

  return { t, locale: lang };
}
