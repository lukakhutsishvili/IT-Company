"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Building2, FolderCode, Megaphone, type LucideIcon } from "lucide-react";
import { site, socialLinks } from "@/constants";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/lib/paths";
import { easeOutSoft } from "@/lib/motion";
import type { Dictionary } from "@/messages/types";

const socialLucide: Record<(typeof socialLinks)[number]["icon"], LucideIcon> = {
  linkedin: Building2,
  github: FolderCode,
  x: Megaphone,
};

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      className="border-t border-slate-800 bg-slate-950"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: easeOutSoft }}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-lg font-bold text-slate-50">{site.name}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">{dict.footer.blurb}</p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((s, i) => {
                const Icon = socialLucide[s.icon];
                return (
                  <motion.a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 transition hover:text-sky-400"
                    aria-label={s.name}
                    whileHover={{ scale: 1.08, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.35 }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </motion.a>
                );
              })}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {dict.footer.company}
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href={localizedPath(locale, "/#services")}
                  className="text-sm text-slate-300 hover:text-white"
                >
                  {dict.nav.services}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(locale, "/#projects")}
                  className="text-sm text-slate-300 hover:text-white"
                >
                  {dict.nav.projects}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(locale, "/#about")}
                  className="text-sm text-slate-300 hover:text-white"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={localizedPath(locale, "/#contact")}
                  className="text-sm text-slate-300 hover:text-white"
                >
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {dict.footer.legal}
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#" className="text-sm text-slate-300 hover:text-white">
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-slate-300 hover:text-white">
                  {dict.footer.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500 sm:text-left">
          © {year} {site.name}. {dict.footer.copyright}
        </p>
      </div>
    </motion.footer>
  );
}
