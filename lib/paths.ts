import type { Locale } from "@/i18n/config";

/** Locale-prefixed path, e.g. `/en/services/foo` or `/en#contact`. */
export function localizedPath(locale: Locale, path: string): string {
  // "/#contact" → "/en#contact" (no slash before #): on the home page the browser then just
  // scrolls to the section instead of loading "/en/" and redirecting, which reloaded the page.
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  if (path.startsWith("#")) return `/${locale}${path}`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `/${locale}`;
  return `/${locale}${normalized}`;
}
