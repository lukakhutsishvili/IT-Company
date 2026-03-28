"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { easeOutSoft } from "@/lib/motion";

function makeVariants(delay: number): Variants {
  return {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay, ease: easeOutSoft },
    },
  };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Extra delay after entering the viewport (seconds). */
  delay?: number;
};

/**
 * Scroll-triggered fade-up; runs once per element when it enters view.
 */
export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-48px" }}
      variants={makeVariants(delay)}
    >
      {children}
    </motion.div>
  );
}
