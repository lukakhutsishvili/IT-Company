"use client";

import { useEffect } from "react";
import type { Locale } from "@/i18n/config";

const htmlLang: Record<Locale, string> = {
  en: "en",
  ka: "ka",
  ru: "ru",
};

/**
 * Syncs `<html lang>` with the active locale (root layout stays valid; attribute updates on navigation).
 */
export function LocaleLang({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = htmlLang[locale];
  }, [locale]);
  return null;
}
