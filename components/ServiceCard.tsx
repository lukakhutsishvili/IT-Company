"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ServiceGlyph } from "@/components/service-icons";
import type { ServiceVisualIcon } from "@/data/servicesData";
import { easeOutSoft } from "@/lib/motion";

type ServiceCardProps = {
  title: string;
  summary: string;
  icon: ServiceVisualIcon;
  accent: "hardware" | "software";
  href: string;
  index?: number;
  viewLabel: string;
};

const accentStyles = {
  hardware: "border-slate-700/80 bg-slate-900/40 ring-1 ring-inset ring-slate-700/50",
  software:
    "border-sky-900/50 bg-slate-900/50 ring-1 ring-inset ring-sky-900/40",
} as const;

/**
 * Service preview tile with Lucide glyph, motion, and link to detail page.
 */
export function ServiceCard({
  title,
  summary,
  icon,
  accent,
  href,
  index = 0,
  viewLabel,
}: ServiceCardProps) {
  const iconWrap =
    accent === "hardware"
      ? "bg-slate-800/80 text-sky-300/90"
      : "bg-sky-950/80 text-sky-400";

  return (
    <motion.article
      className={`rounded-xl border p-6 ${accentStyles[accent]}`}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-32px" }}
      transition={{
        duration: 0.45,
        delay: index * 0.07,
        ease: easeOutSoft,
      }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
    >
      <div
        className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${iconWrap}`}
      >
        <ServiceGlyph icon={icon} className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-50">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{summary}</p>
      <Link
        href={href}
        className="mt-4 inline-flex text-sm font-semibold text-sky-400 hover:text-sky-300"
      >
        {viewLabel} →
      </Link>
    </motion.article>
  );
}
