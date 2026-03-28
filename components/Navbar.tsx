"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site } from "@/constants";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import { localeShortLabel } from "@/i18n/labels";
import { Button } from "@/components/Button";
import { localizedPath } from "@/lib/paths";
import { easeOutSoft } from "@/lib/motion";
import type { Dictionary } from "@/messages/types";

type NavbarProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * Sticky nav: localized hash links, language switcher, audit + contact CTAs.
 */
export function Navbar({ locale, dict }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const pathWithoutLocale = pathname.replace(/^\/(en|ka|ru)(?=\/|$)/, "") || "/";

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md"
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: easeOutSoft }}
    >
      <div className="mx-auto flex min-h-17 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 md:gap-6 lg:min-h-19 lg:px-12 xl:max-w-360 xl:px-16">
        <Link
          href={localizedPath(locale, "/")}
          className="shrink-0 text-lg font-bold tracking-tight text-slate-50 sm:text-xl"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex lg:gap-10 xl:gap-12"
          aria-label="Main"
        >
          {(
            [
              [dict.nav.services, localizedPath(locale, "/#services")],
              [dict.nav.projects, localizedPath(locale, "/#projects")],
              [dict.nav.about, localizedPath(locale, "/#about")],
              [dict.nav.contact, localizedPath(locale, "/#contact")],
            ] as const
          ).map(([label, href], i) => (
            <motion.a
              key={href}
              href={href}
              className="whitespace-nowrap text-[15px] font-medium text-slate-300 transition hover:text-white lg:text-base"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.05, duration: 0.35 }}
            >
              {label}
            </motion.a>
          ))}
          <div className="ml-2 flex items-center gap-2 border-l border-slate-700/80 pl-8 lg:pl-10">
            {locales.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition lg:px-3 lg:text-sm ${
                  loc === locale
                    ? "bg-slate-800/80 text-sky-400"
                    : "text-slate-500 hover:bg-slate-900/80 hover:text-slate-300"
                }`}
                hrefLang={loc}
              >
                {localeShortLabel[loc]}
              </Link>
            ))}
          </div>
          <motion.div
            className="flex items-center gap-3 border-l border-slate-700/80 pl-8 lg:gap-4 lg:pl-10"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.22, duration: 0.35 }}
          >
            <Button
              href={localizedPath(locale, "/#contact")}
              variant="secondary"
              className="px-5! py-2.5! text-sm! lg:px-6! lg:text-base!"
            >
              {dict.nav.requestAudit}
            </Button>
            <Button
              href={localizedPath(locale, "/#contact")}
              variant="primary"
              className="px-5! py-2.5! text-sm! lg:px-6! lg:text-base!"
            >
              {dict.nav.contactUs}
            </Button>
          </motion.div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <div className="flex rounded-lg border border-slate-800 p-0.5">
            {locales.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`}
                className={`px-2 py-1 text-[10px] font-bold uppercase ${
                  loc === locale ? "rounded-md bg-slate-800 text-sky-400" : "text-slate-500"
                }`}
              >
                {localeShortLabel[loc]}
              </Link>
            ))}
          </div>
          <Button href={localizedPath(locale, "/#contact")} variant="primary" className="px-3! py-2! text-xs!">
            {dict.nav.quoteShort}
          </Button>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 transition hover:bg-slate-900"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            {open ? <X className="h-5 w-5" strokeWidth={2} /> : <Menu className="h-5 w-5" strokeWidth={2} />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-slate-800 bg-slate-950 md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: easeOutSoft }}
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {(
                [
                  [dict.nav.services, localizedPath(locale, "/#services")],
                  [dict.nav.projects, localizedPath(locale, "/#projects")],
                  [dict.nav.about, localizedPath(locale, "/#about")],
                  [dict.nav.contact, localizedPath(locale, "/#contact")],
                ] as const
              ).map(([label, href], i) => (
                <motion.a
                  key={href}
                  href={href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + i * 0.05 }}
                >
                  {label}
                </motion.a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-800 pt-3">
                <Button
                  href={localizedPath(locale, "/#contact")}
                  variant="secondary"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  {dict.nav.requestAudit}
                </Button>
                <Button
                  href={localizedPath(locale, "/#contact")}
                  variant="primary"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  {dict.nav.contactUs}
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
