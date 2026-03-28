"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Clock, Headphones } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { easeOutSoft } from "@/lib/motion";
import type { Dictionary } from "@/messages/types";

const icons = [Headphones, BadgeCheck, Clock] as const;

type WhyUsProps = {
  dict: Dictionary;
};

export function WhyUs({ dict }: WhyUsProps) {
  return (
    <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <h2
        id="why-us-heading"
        className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
      >
        {dict.whyUs.title}
      </h2>
      <p className="mt-3 max-w-2xl text-slate-400">{dict.whyUs.intro}</p>
      <ul className="mt-12 grid gap-6 sm:grid-cols-3">
        {dict.whyUs.items.map((item, i) => {
          const Icon = icons[i] ?? Headphones;
          return (
            <motion.li
              key={item.title}
              className="rounded-xl border border-slate-800 bg-slate-900/40 p-6"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: easeOutSoft }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-sky-950/80 text-sky-400">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
            </motion.li>
          );
        })}
      </ul>
    </Reveal>
  );
}
