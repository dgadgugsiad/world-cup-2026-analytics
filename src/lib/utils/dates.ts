import { format, formatDistanceToNow, isToday, isTomorrow, isYesterday, parseISO } from "date-fns";
import { zhCN } from "date-fns/locale";

export function formatMatchDate(date: string | Date, locale = "en"): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  const localeObj = locale === "zh" ? zhCN : undefined;

  if (isToday(d)) return locale === "zh" ? "今天" : "Today";
  if (isTomorrow(d)) return locale === "zh" ? "明天" : "Tomorrow";
  if (isYesterday(d)) return locale === "zh" ? "昨天" : "Yesterday";

  return format(d, "MMM d, EEE", { locale: localeObj });
}

export function formatMatchTime(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "HH:mm");
}

export function formatFullDate(date: string | Date, locale = "en"): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  const localeObj = locale === "zh" ? zhCN : undefined;
  return format(d, "MMMM d, yyyy HH:mm", { locale: localeObj });
}

export function timeAgo(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

export function formatMatchStatus(matchDate: string, status?: string): "upcoming" | "live" | "finished" {
  if (status === "LIVE" || status === "1H" || status === "2H" || status === "HT" || status === "ET") return "live";
  if (status === "FT" || status === "AET" || status === "PEN") return "finished";
  const d = parseISO(matchDate);
  const now = new Date();
  if (d > now) return "upcoming";
  return "finished";
}
