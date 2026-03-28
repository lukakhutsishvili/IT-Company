"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary:
    "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/20 hover:bg-sky-400 active:bg-sky-600",
  secondary:
    "border border-slate-600 bg-slate-800/50 text-slate-100 hover:border-slate-500 hover:bg-slate-800",
  outline:
    "border border-slate-700 bg-transparent text-slate-200 hover:border-slate-500 hover:bg-slate-900/60",
} as const;

export type ButtonVariant = keyof typeof variants;

type ButtonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
} & (
  | ({ href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className">)
  | ({ href?: undefined } & ComponentPropsWithoutRef<"button">)
);

/**
 * Primary interactive control: renders as Next.js `Link` when `href` is set, otherwise a native `button`.
 */
export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`.trim();

  if ("href" in rest && rest.href) {
    const { href, ...linkProps } = rest;
    return (
      <Link href={href} className={cls} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={cls} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {children}
    </button>
  );
}
