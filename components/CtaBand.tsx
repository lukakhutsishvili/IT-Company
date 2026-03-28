"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { localizedPath } from "@/lib/paths";
import { easeOutSoft } from "@/lib/motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/messages/types";

type CtaBandProps = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * Full-width lead band with dual CTAs (audit vs contact).
 */
export function CtaBand({ locale, dict }: CtaBandProps) {
  return (
    <motion.section
      className="border-y border-sky-900/40 bg-linear-to-r from-sky-950/40 via-slate-900/80 to-sky-950/40 py-14 sm:py-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.5, ease: easeOutSoft }}
      aria-labelledby="cta-band-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <h2
            id="cta-band-heading"
            className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
          >
            {dict.cta.bandTitle}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-400">{dict.cta.bandSub}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:shrink-0">
          <Button href={localizedPath(locale, "/#contact")} variant="primary">
            {dict.cta.requestAudit}
          </Button>
          <Button href={localizedPath(locale, "/#contact")} variant="secondary">
            {dict.cta.contactUs}
          </Button>
        </div>
      </div>
    </motion.section>
  );
}
