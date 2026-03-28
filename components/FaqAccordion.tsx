"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { Dictionary } from "@/messages/types";

type FaqAccordionProps = {
  dict: Dictionary;
};

/**
 * Accessible FAQ using Radix Accordion with subtle motion via CSS transitions.
 */
export function FaqAccordion({ dict }: FaqAccordionProps) {
  return (
    <Accordion.Root type="single" collapsible className="w-full space-y-3">
      {dict.faq.items.map((item, i) => (
        <Accordion.Item
          key={i}
          value={`item-${i}`}
          className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40 data-[state=open]:border-slate-700"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-slate-100 transition hover:bg-slate-900/60">
              {item.q}
              <ChevronDown
                className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-data-[state=open]:rotate-180"
                aria-hidden
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="border-t border-slate-800/80 px-5 pb-4 pt-2 text-sm leading-relaxed text-slate-400">
              {item.a}
            </div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
