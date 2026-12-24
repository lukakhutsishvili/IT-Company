import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/Button";
import { ServiceGlyph } from "@/components/service-icons";
import { servicesCatalog, serviceSlugs, type ServiceSlug } from "@/data/servicesData";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { localizedPath } from "@/lib/paths";
import { site } from "@/constants";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    serviceSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: loc, slug } = await params;
  if (!isLocale(loc) || !serviceSlugs.includes(slug as ServiceSlug)) return {};
  const locale = loc as Locale;
  const s = servicesCatalog[slug as ServiceSlug];
  const title = s.title[locale];
  return {
    title,
    description: s.summary[locale],
    openGraph: {
      title: `${title} · ${site.name}`,
      description: s.summary[locale],
      url: `${site.url}/${locale}/services/${slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale: loc, slug } = await params;
  if (!isLocale(loc) || !serviceSlugs.includes(slug as ServiceSlug)) notFound();

  const locale = loc as Locale;
  const dict = await getDictionary(locale);
  const s = servicesCatalog[slug as ServiceSlug];
  const title = s.title[locale];
  const description = s.description[locale];
  const highlights = s.highlights[locale];

  const accent =
    s.category === "hardware"
      ? "border-slate-700/80 bg-slate-900/50 ring-slate-700/50"
      : "border-sky-900/50 bg-slate-900/50 ring-sky-900/40";
  const iconWrap =
    s.category === "hardware"
      ? "bg-slate-800/80 text-sky-300/90"
      : "bg-sky-950/80 text-sky-400";

  return (
    <main className="flex-1">
      <article className="border-b border-slate-800/80">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Link
            href={localizedPath(locale, "/#services")}
            className="text-sm font-medium text-sky-400 hover:text-sky-300"
          >
            ← {dict.serviceDetail.back}
          </Link>
          <div
            className={`mt-8 inline-flex h-14 w-14 items-center justify-center rounded-xl ring-1 ring-inset ${iconWrap}`}
          >
            <ServiceGlyph icon={s.icon} className="h-7 w-7" />
          </div>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-50 wrap-anywhere sm:text-4xl">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-400">{description}</p>
          <div className={`mt-10 rounded-xl border p-6 ring-1 ring-inset ${accent}`}>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              {dict.serviceDetail.highlights}
            </h2>
            <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-slate-300">
              {highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href={localizedPath(locale, "/#contact")} variant="primary">
              {dict.cta.requestAudit}
            </Button>
            <Button href={localizedPath(locale, "/#contact")} variant="secondary">
              {dict.cta.contactUs}
            </Button>
          </div>
        </div>
      </article>
      <CtaBand locale={locale} dict={dict} />
    </main>
  );
}
