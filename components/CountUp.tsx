"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

/**
 * Counts the first number in `value` up from 0 when the element scrolls into view,
 * e.g. "15+ yrs" → 0+ … 15+. Text without a number is shown as is.
 */
export function CountUp({ value, duration = 1.4 }: { value: string; duration?: number }) {
  const match = value.match(/\d+/);
  const target = match ? Number(match[0]) : null;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [current, setCurrent] = useState(target);

  useEffect(() => {
    if (!inView || target === null) return;
    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setCurrent(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target, duration]);

  if (!match || target === null) return <span ref={ref}>{value}</span>;

  const before = value.slice(0, match.index);
  const after = value.slice((match.index ?? 0) + match[0].length);
  return (
    <span ref={ref} className="tabular-nums">
      {before}
      {current}
      {after}
    </span>
  );
}
