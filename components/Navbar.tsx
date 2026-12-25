"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { site } from "@/constants";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import { localeShortLabel } from "@/i18n/labels";
import { Button } from "@/components/Button";
import { ServiceGlyph } from "@/components/service-icons";
import type { ServiceVisualIcon } from "@/data/servicesData";
import { localizedPath } from "@/lib/paths";
import { easeOutSoft } from "@/lib/motion";
import type { Dictionary } from "@/messages/types";

export type NavService = { slug: string; title: string; icon: ServiceVisualIcon };

type NavbarProps = {
  locale: Locale;
  dict: Dictionary;
  services: { hardware: NavService[]; software: NavService[] };
};

/**
 * Sticky nav: services dropdown, localized hash links, language switcher, CTAs,
 * a dropdown menu for phones and tablets, and a scroll progress bar.
 */
export function Navbar({ locale, dict, services }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  const pathWithoutLocale = pathname.replace(/^\/(en|ka|ru)(?=\/|$)/, "") || "/";

  // Scroll progress: 0 at the top of the page, 1 at the bottom.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Restores page scrolling; set while the mobile menu is open.
  const unlockScroll = useRef<(() => void) | null>(null);

  const openMobile = () => {
    setMobileServicesOpen(false);
    setOpen(true);
  };

  // The services submenu is collapsed on the next open, not here: collapsing it while the
  // menu closes would start a height animation that resets the page's scroll position.
  const closeMobile = () => {
    // Unlock first, so a link chosen in the menu can scroll the page to its section.
    unlockScroll.current?.();
    setOpen(false);
  };

  // Section links in the mobile menu (e.g. "/en#contact"): close the menu, then scroll to the
  // section ourselves. Letting the browser jump in the same click as the scroll unlock
  // left the page where it was. Links to another page navigate normally.
  const goToSection = (e: MouseEvent<HTMLAnchorElement>) => {
    const url = new URL(e.currentTarget.href);
    const target = url.hash ? document.getElementById(url.hash.slice(1)) : null;
    closeMobile();
    if (!target || url.pathname !== window.location.pathname) return;
    e.preventDefault();
    window.history.pushState(null, "", url.hash);
    requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  // While the mobile menu is open: the page behind it does not scroll, Escape closes it,
  // and it closes by itself if the window grows to desktop width.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const unlock = () => {
      root.style.overflow = previousOverflow;
    };
    unlockScroll.current = unlock;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) close();
    };
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      unlock();
      unlockScroll.current = null;
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const sectionLinks = [
    [dict.nav.projects, localizedPath(locale, "/#projects")],
    [dict.nav.about, localizedPath(locale, "/#about")],
    [dict.nav.contact, localizedPath(locale, "/#contact")],
  ] as const;

  return (
    <motion.header
      className="sticky top-0 z-55 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md"
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: easeOutSoft }}
    >
      <div className="mx-auto flex min-h-17 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8 md:gap-6 lg:min-h-19 lg:px-12 xl:max-w-360 2xl:px-16">
        <Link
          href={localizedPath(locale, "/")}
          className="shrink-0 text-lg font-bold tracking-tight text-slate-50 sm:text-xl"
          onClick={closeMobile}
        >
          {site.name}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-5 2xl:gap-8" aria-label="Main">
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.35 }}
          >
            <ServicesDropdown locale={locale} dict={dict} services={services} />
          </motion.div>
          {sectionLinks.map(([label, href], i) => (
            <motion.a
              key={href}
              href={href}
              className="whitespace-nowrap text-[15px] font-medium text-slate-300 transition hover:text-white lg:text-base"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.13 + i * 0.05, duration: 0.35 }}
            >
              {label}
            </motion.a>
          ))}
          <div className="ml-2 flex items-center gap-2 border-l border-slate-700/80 pl-6 2xl:pl-8">
            {locales.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`}
                className={`rounded-md px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition lg:px-3 lg:text-sm ${
                  loc === locale
                    ? "bg-slate-800/80 text-sky-400"
                    : "text-slate-500 hover:bg-slate-900/80 hover:text-slate-300"
                }`}
                hrefLang={loc}
              >
                {localeShortLabel[loc]}
              </Link>
            ))}
          </div>
          <motion.div
            className="hidden items-center gap-3 border-l border-slate-700/80 pl-6 xl:flex 2xl:pl-8"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.22, duration: 0.35 }}
          >
            <Button
              href={localizedPath(locale, "/#contact")}
              variant="secondary"
              className="px-5! py-2.5! text-sm! lg:px-6! lg:text-base!"
            >
              {dict.nav.requestAudit}
            </Button>
            <Button
              href={localizedPath(locale, "/#contact")}
              variant="primary"
              className="px-5! py-2.5! text-sm! lg:px-6! lg:text-base!"
            >
              {dict.nav.contactUs}
            </Button>
          </motion.div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          {/* Below 400px there is no room for it here; it moves into the menu instead. */}
          <div className="flex rounded-lg border border-slate-800 p-0.5 max-[399px]:hidden">
            {locales.map((loc) => (
              <Link
                key={loc}
                href={`/${loc}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`}
                className={`px-2 py-1 text-[10px] font-bold uppercase ${
                  loc === locale ? "rounded-md bg-slate-800 text-sky-400" : "text-slate-500"
                }`}
              >
                {localeShortLabel[loc]}
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 transition hover:bg-slate-900"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => (open ? closeMobile() : openMobile())}
          >
            <span className="sr-only">{dict.nav.menu}</span>
            {open ? <X className="h-5 w-5" strokeWidth={2} /> : <Menu className="h-5 w-5" strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Mobile menu: drops down over the page (absolute, below the sticky header) instead of
          pushing the content down. A dimmed backdrop covers the rest of the screen; tapping it closes the menu. */}
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-backdrop"
            aria-hidden
            className="absolute inset-x-0 top-full h-dvh bg-slate-950/70 lg:hidden"
            onClick={closeMobile}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        ) : null}
        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-y border-slate-800 bg-slate-950 shadow-2xl shadow-black/60 lg:hidden"
            // Revealed top-down with a clip-path: unlike a height: "auto" animation it needs no
            // layout measuring, which would reset the page's scroll position mid-scroll.
            initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0 }}
            transition={{ duration: 0.28, ease: easeOutSoft }}
          >
            <div className="mx-auto flex max-w-3xl flex-col gap-1 px-4 py-4">
              <div className="mb-2 flex gap-2 min-[400px]:hidden">
                {locales.map((loc) => (
                  <Link
                    key={loc}
                    href={`/${loc}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`}
                    hrefLang={loc}
                    onClick={closeMobile}
                    className={`flex-1 rounded-lg border px-3 py-2 text-center text-xs font-bold uppercase ${
                      loc === locale
                        ? "border-sky-700 bg-slate-800 text-sky-400"
                        : "border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                    }`}
                  >
                    {localeShortLabel[loc]}
                  </Link>
                ))}
              </div>
              <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 }}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-900"
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                >
                  {dict.nav.services}
                  <ChevronDown
                    className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen ? (
                    <motion.ul
                      id="mobile-services"
                      className="overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: easeOutSoft }}
                    >
                      {[...services.hardware, ...services.software].map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={localizedPath(locale, `/services/${s.slug}`)}
                            className="ml-3 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-white"
                            onClick={closeMobile}
                          >
                            <ServiceGlyph icon={s.icon} className="h-4 w-4 text-sky-400" />
                            {s.title}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <a
                          href={localizedPath(locale, "/#services")}
                          className="ml-3 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-sky-400 hover:bg-slate-900 hover:text-sky-300"
                          onClick={goToSection}
                        >
                          {dict.nav.allServices}
                          <ArrowRight className="h-4 w-4" aria-hidden />
                        </a>
                      </li>
                    </motion.ul>
                  ) : null}
                </AnimatePresence>
              </motion.div>
              {sectionLinks.map(([label, href], i) => (
                <motion.a
                  key={href}
                  href={href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900"
                  onClick={goToSection}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.09 + i * 0.05 }}
                >
                  {label}
                </motion.a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-800 pt-3 sm:flex-row">
                <Button
                  href={localizedPath(locale, "/#contact")}
                  variant="secondary"
                  className="w-full sm:flex-1"
                  onClick={closeMobile}
                >
                  {dict.nav.requestAudit}
                </Button>
                <Button
                  href={localizedPath(locale, "/#contact")}
                  variant="primary"
                  className="w-full sm:flex-1"
                  onClick={closeMobile}
                >
                  {dict.nav.contactUs}
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r from-sky-500 to-cyan-300"
        style={{ scaleX: progress }}
        aria-hidden
      />
    </motion.header>
  );
}

/**
 * Desktop "Services" dropdown: opens on hover or click, closes on mouse leave,
 * a click outside, Escape, or choosing a link.
 */
function ServicesDropdown({
  locale,
  dict,
  services,
}: {
  locale: Locale;
  dict: Dictionary;
  services: NavbarProps["services"];
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  const columns = [
    [dict.servicesSection.hardware, services.hardware],
    [dict.servicesSection.software, services.software],
  ] as const;

  return (
    <div
      ref={rootRef}
      className="relative"
      // Hover opens it for a mouse only; on touch screens a tap on the button toggles it.
      onPointerEnter={(e) => e.pointerType === "mouse" && openNow()}
      onPointerLeave={(e) => e.pointerType === "mouse" && closeSoon()}
    >
      <button
        type="button"
        className={`inline-flex items-center gap-1 whitespace-nowrap text-[15px] font-medium transition hover:text-white lg:text-base ${
          open ? "text-white" : "text-slate-300"
        }`}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="services-menu"
        onClick={(e) => {
          // A mouse has already opened it on hover, so a click keeps it open;
          // touch and keyboard (Enter/Space) toggle it.
          if ((e.nativeEvent as PointerEvent).pointerType === "mouse") openNow();
          else setOpen((v) => !v);
        }}
      >
        {dict.nav.services}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180 text-sky-400" : "text-slate-500"}`}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open ? (
          <div key="services-menu" className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4">
            <motion.div
              id="services-menu"
              className="w-[min(36rem,calc(100vw-2rem))] origin-top rounded-2xl border border-slate-800 bg-slate-950 p-3 shadow-2xl shadow-black/60"
              initial={{ opacity: 0, y: 8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.97 }}
              transition={{ duration: 0.18, ease: easeOutSoft }}
            >
              <div className="grid grid-cols-2 gap-2">
                {columns.map(([heading, items]) => (
                  <div key={heading}>
                    <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {heading}
                    </p>
                    <ul>
                      {items.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={localizedPath(locale, `/services/${s.slug}`)}
                            className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-slate-900 hover:text-white"
                            onClick={() => setOpen(false)}
                          >
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-900 text-sky-400 ring-1 ring-slate-800 transition group-hover:bg-sky-500 group-hover:text-slate-950 group-hover:ring-sky-400">
                              <ServiceGlyph icon={s.icon} className="h-4 w-4" />
                            </span>
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <a
                href={localizedPath(locale, "/#services")}
                className="group mt-2 flex items-center justify-between rounded-lg border-t border-slate-800 px-3 pb-1 pt-3 text-sm font-semibold text-sky-400 transition hover:text-sky-300"
                onClick={() => setOpen(false)}
              >
                {dict.nav.allServices}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </a>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
