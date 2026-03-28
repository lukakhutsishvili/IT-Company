import type { Locale } from "@/i18n/config";

export const caseStudyIds = ["finance-platform", "retail-network", "healthcare-cloud"] as const;

export type CaseStudyId = (typeof caseStudyIds)[number];

type Localized = Record<Locale, string>;

export type CaseStudy = {
  id: CaseStudyId;
  industry: Localized;
  title: Localized;
  summary: Localized;
  outcome: Localized;
};

export const caseStudies: Record<CaseStudyId, CaseStudy> = {
  "finance-platform": {
    id: "finance-platform",
    industry: {
      en: "Financial services",
      ka: "ფინანსური სერვისები",
      ru: "Финансовые услуги",
    },
    title: {
      en: "Zero-downtime cluster refresh",
      ka: "კლასტერის განახლება ფერხების გარეშე",
      ru: "Обновление кластера без простоя",
    },
    summary: {
      en: "Replaced aging hosts, validated storage multipathing, and cut incident volume during trading hours by 62%.",
      ka: "შევცვალეთ მოძველებული ჰოსტები, ვამოწმებდით საცავის multipathing-ს და ვაჭრობის საათებში ინციდენტების მოცულობა 62%-ით შევამცირეთ.",
      ru: "Заменили устаревшие хосты, проверили multipathing СХД и снизили инциденты в торговые часы на 62%.",
    },
    outcome: {
      en: "62% fewer P1s in quarter one post-migration",
      ka: "62%-ით ნაკლები P1 მიგრაციის შემდგომ პირველ კვარტალში",
      ru: "На 62% меньше P1 в первом квартале после миграции",
    },
  },
  "retail-network": {
    id: "retail-network",
    industry: {
      en: "Retail",
      ka: "საცალო ვაჭრობა",
      ru: "Розница",
    },
    title: {
      en: "Nationwide store Wi‑Fi refresh",
      ka: "მაღაზიების Wi‑Fi-ის განახლება ქვეყნის მასშტაბით",
      ru: "Обновление Wi‑Fi в магазинах по стране",
    },
    summary: {
      en: "Standardized AP profiles, captive portal SSO, and centralized syslog for 140+ locations.",
      ka: "სტანდარტიზებული AP პროფილები, captive portal SSO და ცენტრალიზებული syslog 140+ ლოკაციისთვის.",
      ru: "Стандартизировали профили ТД, SSO на captive portal и централизовали syslog для 140+ точек.",
    },
    outcome: {
      en: "Help-desk Wi‑Fi tickets −41% YoY",
      ka: "Wi‑Fi ბილეთები help-desk-ში −41% წლიურად",
      ru: "Тикеты Wi‑Fi в саппорте −41% г/г",
    },
  },
  "healthcare-cloud": {
    id: "healthcare-cloud",
    industry: {
      en: "Healthcare",
      ka: "ჯანდაცვა",
      ru: "Здравоохранение",
    },
    title: {
      en: "Hybrid DR with encrypted replication",
      ka: "ჰიბრიდული DR დაშიფრული რეპლიკაციით",
      ru: "Гибридный DR с шифрованной репликацией",
    },
    summary: {
      en: "Built RPO under 15 minutes with audited key custody and quarterly failover drills.",
      ka: "RPO 15 წუთზე ნაკლები აუდიტირებადი გასაღების მოვლით და კვარტალური failover სწავლებით.",
      ru: "RPO менее 15 минут с аудируемым хранением ключей и квартальными учениями.",
    },
    outcome: {
      en: "Audit-ready evidence pack each quarter",
      ka: "აუდიტისთვის მზად მტკიცებულების პაკეტი ყოველ კვარტალში",
      ru: "Пакет доказательств для аудита каждый квартал",
    },
  },
};

export function listCaseStudies(locale: Locale) {
  return caseStudyIds.map((id) => {
    const c = caseStudies[id];
    return {
      id,
      industry: c.industry[locale],
      title: c.title[locale],
      summary: c.summary[locale],
      outcome: c.outcome[locale],
    };
  });
}
