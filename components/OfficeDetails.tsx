"use client";

import { motion } from "framer-motion";
import { Clock, Copy, Mail, MapPin, Phone } from "lucide-react";
import { useToast } from "@/components/Toast";
import { office } from "@/constants";
import { easeOutSoft } from "@/lib/motion";
import type { Dictionary } from "@/messages/types";

type OfficeDetailsProps = {
  dict: Dictionary;
};

/**
 * Office block with Lucide icons for quick visual scanning.
 * Phone and email have a copy button that reports the result with a toast.
 */
export function OfficeDetails({ dict }: OfficeDetailsProps) {
  const toast = useToast();

  async function copy(value: string) {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(value);
      toast(`${dict.toast.copied} ${value}`, "success");
    } catch {
      toast(dict.toast.copyFailed, "error");
    }
  }

  const copyButton = (value: string, what: string) => (
    <button
      type="button"
      onClick={() => copy(value)}
      className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-800 hover:text-sky-400"
      aria-label={`${dict.contact.copy}: ${what}`}
      title={dict.contact.copy}
    >
      <Copy className="h-3.5 w-3.5" aria-hidden />
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: easeOutSoft }}
    >
      <h3 className="text-lg font-semibold text-slate-100">{dict.contact.office}</h3>
      <address className="mt-4 flex gap-3 not-italic text-sm leading-relaxed text-slate-400">
        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-500/90" aria-hidden />
        <span>
          {office.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </span>
      </address>
      <dl className="mt-8 space-y-5 text-sm">
        <div className="flex gap-3">
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-500/90" aria-hidden />
          <div>
            <dt className="font-medium text-slate-500">{dict.contact.phone}</dt>
            <dd className="mt-1 flex items-center gap-2">
              <a
                href={`tel:${office.phone.replace(/\s/g, "")}`}
                className="text-sky-400 hover:text-sky-300"
              >
                {office.phone}
              </a>
              {copyButton(office.phone, dict.contact.phone)}
            </dd>
          </div>
        </div>
        <div className="flex gap-3">
          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-500/90" aria-hidden />
          <div>
            <dt className="font-medium text-slate-500">{dict.contact.email}</dt>
            <dd className="mt-1 flex items-center gap-2">
              <a href={`mailto:${office.email}`} className="break-all text-sky-400 hover:text-sky-300">
                {office.email}
              </a>
              {copyButton(office.email, dict.contact.email)}
            </dd>
          </div>
        </div>
        <div className="flex gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-500/90" aria-hidden />
          <div>
            <dt className="font-medium text-slate-500">{dict.contact.hours}</dt>
            <dd className="mt-1 text-slate-300">{dict.contact.hoursValue}</dd>
          </div>
        </div>
      </dl>
    </motion.div>
  );
}
