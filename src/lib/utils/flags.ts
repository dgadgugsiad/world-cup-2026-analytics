const FLAG_CDN_BASE = "https://flagcdn.com/w80";

export function getFlagUrl(countryCode: string): string {
  return `${FLAG_CDN_BASE}/${countryCode.toLowerCase()}.png`;
}

export function getFlagEmoji(countryCode: string): string {
  const code = countryCode.toUpperCase();
  const offset = 127397;
  return String.fromCodePoint(...[...code].map((c) => c.charCodeAt(0) + offset));
}
