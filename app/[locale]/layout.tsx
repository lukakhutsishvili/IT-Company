import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { LocaleLang } from "@/components/LocaleLang";
import { Navbar } from "@/components/Navbar";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { site } from "@/constants";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ka: "ka_GE",
  ru: "ru_RU",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: loc } = await params;
  if (!isLocale(loc)) return {};
  const dict = await getDictionary(loc);
  return {
    title: dict.meta.titleSuffix,
    description: dict.meta.description,
    openGraph: {
      title: dict.meta.titleSuffix,
      description: dict.meta.description,
      locale: ogLocale[loc],
      siteName: site.name,
      type: "website",
      url: `${site.url}/${loc}`,
    },
    alternates: {
      canonical: `/${loc}`,
      languages: { en: "/en", ka: "/ka", ru: "/ru" },
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: loc } = await params;
  if (!isLocale(loc)) notFound();

  const dict = await getDictionary(loc);

  return (
    <>
      <LocaleLang locale={loc} />
      <Navbar locale={loc} dict={dict} />
      {children}
      <Footer locale={loc} dict={dict} />
    </>
  );
}
