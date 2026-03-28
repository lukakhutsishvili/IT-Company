import type { Locale } from "./config";
import type { Dictionary } from "@/messages/types";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/messages/en").then((m) => m.default),
  ka: () => import("@/messages/ka").then((m) => m.default),
  ru: () => import("@/messages/ru").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}
