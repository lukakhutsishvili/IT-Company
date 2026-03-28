"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { listCaseStudies } from "@/data/caseStudiesData";
import { easeOutSoft } from "@/lib/motion";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/messages/types";

type CaseStudiesGridProps = {
  locale: Locale;
  dict: Dictionary;
};

export function CaseStudiesGrid({ locale, dict }: CaseStudiesGridProps) {
  const items = listCaseStudies(locale);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h2
        id="projects-heading"
        className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
      >
        {dict.caseStudies.title}
      </h2>
      <p className="mt-3 max-w-2xl text-slate-400">{dict.caseStudies.intro}</p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map((c, i) => (
          <motion.article
            key={c.id}
            className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-6"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-32px" }}
            transition={{ duration: 0.42, delay: i * 0.07, ease: easeOutSoft }}
            whileHover={{ y: -2, transition: { duration: 0.2 } }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-400/90">
              <Briefcase className="h-3.5 w-3.5" aria-hidden />
              {c.industry}
            </div>
            <h3 className="mt-3 text-lg font-semibold text-slate-50">{c.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{c.summary}</p>
            <p className="mt-4 border-t border-slate-800 pt-4 text-xs font-medium text-slate-500">
              <span className="text-slate-500">{dict.caseStudies.result}: </span>
              <span className="text-slate-300">{c.outcome}</span>
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
