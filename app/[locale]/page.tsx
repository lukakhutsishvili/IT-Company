import { CaseStudiesGrid } from "@/components/CaseStudiesGrid";
import { CtaBand } from "@/components/CtaBand";
import { ContactForm } from "@/components/ContactForm";
import { CountUp } from "@/components/CountUp";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroContent } from "@/components/HeroContent";
import { OfficeDetails } from "@/components/OfficeDetails";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { WhyUs } from "@/components/WhyUs";
import { listServicesByCategory } from "@/data/servicesData";
import { getDictionary } from "@/i18n/get-dictionary";
import { localizedPath } from "@/lib/paths";
import { isLocale, type Locale } from "@/i18n/config";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: PageProps) {
  const { locale: loc } = await params;
  if (!isLocale(loc)) notFound();
  const locale = loc as Locale;

  const dict = await getDictionary(locale);
  const hardware = listServicesByCategory("hardware", locale);
  const software = listServicesByCategory("software", locale);

  return (
    <main className="flex-1">
      <section
        className="relative overflow-hidden border-b border-slate-800/80"
        aria-labelledby="hero-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(56,189,248,0.15),transparent)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-40 mask-[linear-gradient(to_bottom,white,transparent)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(51 65 85 / 0.25) 1px, transparent 1px)",
            backgroundSize: "48px 100%",
          }}
          aria-hidden
        />
        <HeroContent
          eyebrow={dict.hero.eyebrow}
          headline={dict.hero.headline}
          subhead={dict.hero.subhead}
          primaryCta={{
            label: dict.hero.primaryCta,
            href: localizedPath(locale, "/#contact"),
          }}
          secondaryCta={{
            label: dict.hero.secondaryCta,
            href: localizedPath(locale, "/#services"),
          }}
          taglineLine={dict.hero.taglineSuffix}
        />
      </section>

      <section
        id="services"
        className="scroll-mt-20 border-b border-slate-800/80 bg-slate-950 py-20 sm:py-24"
        aria-labelledby="services-heading"
      >
        <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2
            id="services-heading"
            className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
          >
            {dict.servicesSection.title}
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">{dict.servicesSection.intro}</p>

          <div className="mt-14 grid gap-14 lg:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold text-slate-100">
                {dict.servicesSection.hardware}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{dict.servicesPreview.hardwareIntro}</p>
              <div className="mt-8 grid gap-4">
                {hardware.map((item, i) => (
                  <ServiceCard
                    key={item.slug}
                    title={item.title}
                    summary={item.summary}
                    icon={item.icon}
                    accent="hardware"
                    href={localizedPath(locale, `/services/${item.slug}`)}
                    index={i}
                    viewLabel={dict.servicesSection.viewService}
                  />
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-100">
                {dict.servicesSection.software}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{dict.servicesPreview.softwareIntro}</p>
              <div className="mt-8 grid gap-4">
                {software.map((item, i) => (
                  <ServiceCard
                    key={item.slug}
                    title={item.title}
                    summary={item.summary}
                    icon={item.icon}
                    accent="software"
                    href={localizedPath(locale, `/services/${item.slug}`)}
                    index={i}
                    viewLabel={dict.servicesSection.viewService}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section
        id="projects"
        className="scroll-mt-20 border-b border-slate-800/80 py-20 sm:py-24"
        aria-labelledby="projects-heading"
      >
        <Reveal className="w-full">
          <CaseStudiesGrid locale={locale} dict={dict} />
        </Reveal>
      </section>

      <section
        id="why-us"
        className="scroll-mt-20 border-b border-slate-800/80 bg-slate-950 py-20 sm:py-24"
        aria-labelledby="why-us-heading"
        role="region"
      >
        <WhyUs dict={dict} />
      </section>

      <section
        id="about"
        className="scroll-mt-20 border-b border-slate-800/80 py-20 sm:py-24"
        aria-labelledby="about-heading"
      >
        <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" delay={0.04}>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2
                id="about-heading"
                className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
              >
                {dict.about.title}
              </h2>
              <div className="mt-6 space-y-4 text-slate-400">
                {dict.about.paragraphs.map((p, i) => (
                  <p key={i} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:gap-6">
              {dict.about.highlights.map((h) => (
                <li
                  key={h.label}
                  className="rounded-xl border border-slate-800 bg-slate-900/40 p-5"
                >
                  <p className="text-2xl font-bold text-sky-400">
                    <CountUp value={h.value} />
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-300">{h.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section
        id="faq"
        className="scroll-mt-20 border-b border-slate-800/80 py-20 sm:py-24"
        aria-labelledby="faq-heading"
      >
        <Reveal className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8" delay={0.05}>
          <h2
            id="faq-heading"
            className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
          >
            {dict.faq.title}
          </h2>
          <p className="mt-3 text-slate-400">{dict.faq.intro}</p>
          <div className="mt-10">
            <FaqAccordion dict={dict} />
          </div>
        </Reveal>
      </section>

      <CtaBand locale={locale} dict={dict} />

      <section
        id="contact"
        className="scroll-mt-20 bg-slate-950 py-20 sm:py-24"
        aria-labelledby="contact-heading"
      >
        <Reveal className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" delay={0.06}>
          <h2
            id="contact-heading"
            className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl"
          >
            {dict.contact.title}
          </h2>
          <p className="mt-3 max-w-2xl text-slate-400">{dict.contact.intro}</p>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-6 sm:p-8">
              <ContactForm dict={dict} />
            </div>
            <OfficeDetails dict={dict} />
          </div>
        </Reveal>
      </section>
    </main>
  );
}
