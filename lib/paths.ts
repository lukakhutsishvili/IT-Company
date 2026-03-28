import type { Locale } from "@/i18n/config";

/** Locale-prefixed path, e.g. `/en/services/foo` or `/en#contact`. */
export function localizedPath(locale: Locale, path: string): string {
  if (path.startsWith("#")) return `/${locale}${path}`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}
