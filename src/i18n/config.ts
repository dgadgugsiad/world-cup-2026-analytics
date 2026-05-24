import en from "./locales/en.json";
import zh from "./locales/zh.json";

export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];

export const messages: Record<Locale, typeof en> = { en, zh };

export function getMessages(locale: Locale) {
  return messages[locale] || messages.en;
}
