"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/Button";
import { easeOutSoft } from "@/lib/motion";

type Cta = { label: string; href: string };

type HeroContentProps = {
  eyebrow: string;
  headline: string;
  subhead: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  taglineLine: string;
};

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOutSoft },
  },
};

/**
 * Hero copy with a light stagger so the headline reads top-to-bottom.
 */
export function HeroContent({
  eyebrow,
  headline,
  subhead,
  primaryCta,
  secondaryCta,
  taglineLine,
}: HeroContentProps) {
  return (
    <motion.div
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
      variants={container}
      initial="hidden"
      animate="visible"
    >
      <motion.p
        variants={item}
        className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400"
      >
        {eyebrow}
      </motion.p>
      <motion.h1
        variants={item}
        id="hero-heading"
        className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
      >
        {headline}
      </motion.h1>
      <motion.p
        variants={item}
        className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400"
      >
        {subhead}
      </motion.p>
      <motion.div
        variants={item}
        className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <Button href={primaryCta.href} variant="primary">
          {primaryCta.label}
        </Button>
        <Button href={secondaryCta.href} variant="secondary">
          {secondaryCta.label}
        </Button>
      </motion.div>
      <motion.p variants={item} className="mt-10 text-sm text-slate-500">
        {taglineLine}
      </motion.p>
    </motion.div>
  );
}
