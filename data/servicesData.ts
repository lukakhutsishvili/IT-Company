import type { Locale } from "@/i18n/config";

export const serviceSlugs = [
  "server-setup",
  "network-infrastructure",
  "hardware-procurement",
  "managed-it-services",
  "cloud-migration",
  "cybersecurity",
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

/** Lucide-backed keys used by service visuals */
export type ServiceVisualIcon =
  | "server"
  | "network"
  | "shopping-cart"
  | "headset"
  | "cloud-upload"
  | "shield";

type Localized = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;

export type ServiceDetail = {
  slug: ServiceSlug;
  category: "hardware" | "software";
  icon: ServiceVisualIcon;
  title: Localized;
  summary: Localized;
  description: Localized;
  highlights: LocalizedList;
};

export const servicesCatalog: Record<ServiceSlug, ServiceDetail> = {
  "server-setup": {
    slug: "server-setup",
    category: "hardware",
    icon: "server",
    title: {
      en: "Server Setup",
      ka: "სერვერის დაყენება",
      ru: "Настройка серверов",
    },
    summary: {
      en: "Rack design, OS hardening, monitoring hooks, and handover documentation.",
      ka: "სტელაჟის დიზაინი, OS გამკაცრება, მონიტორინგი და გადაცემის დოკუმენტაცია.",
      ru: "Проектирование стоек, усиление ОС, мониторинг и документация передачи.",
    },
    description: {
      en: "We plan capacity, install and cable cleanly, baseline firmware and drivers, configure RAID and backups, and validate failover paths before go-live. You receive runbooks and escalation paths aligned to your SLA.",
      ka: "ვგეგმავთ ტევადობას, ვაყენებთ და ვაკაბელავთ სუფთად, ვაბაზირებთ firmware-ს და დრაივერებს, ვაკონფიგურირებთ RAID-ს და სარეზერვო კოპიებს და ვამოწმებთ failover-ს გაშვებამდე. იღებთ runbook-ებს და ესკალაციის გზებს SLA-სთან შესაბამისად.",
      ru: "Планируем ёмкость, аккуратно монтируем и кабелируем, базируем прошивки и драйверы, настраиваем RAID и резервное копирование и проверяем отказоустойчивость до запуска. Вы получаете runbook и эскалации под ваш SLA.",
    },
    highlights: {
      en: [
        "Hardware & hypervisor readiness checks",
        "Patch and baseline policy from day one",
        "Monitoring integration (SNMP, agents, or cloud)",
      ],
      ka: [
        "აპარატურისა და ჰიპერვიზორის მზადყოფნის შემოწმება",
        "პაჩებისა და ბაზის პოლიტიკა პირველი დღიდან",
        "მონიტორინგის ინტეგრაცია (SNMP, აგენტები ან ღრუბელი)",
      ],
      ru: [
        "Проверки готовности железа и гипервизора",
        "Политика патчей и базовой линии с первого дня",
        "Интеграция мониторинга (SNMP, агенты или облако)",
      ],
    },
  },
  "network-infrastructure": {
    slug: "network-infrastructure",
    category: "hardware",
    icon: "network",
    title: {
      en: "Network Infrastructure",
      ka: "ქსელის ინფრასტრუქტურა",
      ru: "Сетевая инфраструктура",
    },
    summary: {
      en: "Switching, routing, Wi‑Fi, and secure segmentation for growing teams.",
      ka: "კომუტაცია, მარშრუტიზაცია, Wi‑Fi და უსაფრთხო სეგმენტაცია მზარდი გუნდებისთვის.",
      ru: "Коммутация, маршрутизация, Wi‑Fi и безопасная сегментация для растущих команд.",
    },
    description: {
      en: "From site surveys to VLAN design and firewall policies, we build networks that are observable and maintainable. We document every port, SSID, and rule so your team—or ours—can operate with confidence.",
      ka: "საიტის გამოკვლევიდან VLAN-ის დიზაინამდე და firewall პოლიტიკებამდე, ვაშენებთ ქსელებს, რომლებიც ხილული და მართვადია. ვაფიქსირებთ ყველა პორტს, SSID-ს და წესს, რათა თქვენმა გუნდმა—ან ჩვენმა—დარწმუნებული იყოს.",
      ru: "От обследования площадки до VLAN и политик фаервола мы строим наблюдаемые и сопровождаемые сети. Документируем каждый порт, SSID и правило.",
    },
    highlights: {
      en: [
        "Structured cabling and rack hygiene",
        "Guest and IoT isolation patterns",
        "Performance validation under load",
      ],
      ka: [
        "სტრუქტურირებული კაბელირება და სტელაჟის წესრიგი",
        "სტუმრისა და IoT იზოლაციის მოდელები",
        "შესრულების ვალიდაცია დატვირთვის ქვეშ",
      ],
      ru: [
        "Структурированные кабели и порядок в стойках",
        "Изоляция гостевых и IoT сегментов",
        "Проверка производительности под нагрузкой",
      ],
    },
  },
  "hardware-procurement": {
    slug: "hardware-procurement",
    category: "hardware",
    icon: "shopping-cart",
    title: {
      en: "Hardware Procurement",
      ka: "აპარატურის შესყიდვა",
      ru: "Закупка оборудования",
    },
    summary: {
      en: "Vendor-neutral sourcing, lifecycle planning, and warranty tracking.",
      ka: "ვენდორ-ნეიტრალური სორსინგი, ცხოვრების ციკლის დაგეგმვა და გარანტიის თრეკინგი.",
      ru: "Нейтральный подбор вендоров, планирование жизненного цикла и учёт гарантий.",
    },
    description: {
      en: "We translate requirements into BOMs, compare TCO—not just sticker price—and coordinate logistics and asset tagging. You get a single invoice narrative and clear refresh windows.",
      ka: "ვათარგმნით მოთხოვნებს BOM-ებში, ვადარებთ TCO-ს (არა მხოლოდ ფასს), ვაკოორდინირებთ ლოგისტიკასა და აქტივების მარკირებას. იღებთ ერთიან ინვოისის აღწერასა და განახლების ნათარ ფანჯრებს.",
      ru: "Переводим требования в спецификации, сравниваем TCO, а не только ценник, координируем логистику и маркировку активов. Один понятный счёт и окна обновлений.",
    },
    highlights: {
      en: [
        "Standards-based specs (no shelf-ware)",
        "Spares and RMA workflows",
        "Disposal and data-destruction guidance",
      ],
      ka: [
        "სტანდარტებზე დაფუძნებული სპეციფიკაციები",
        "სათადარიგო ნაწილები და RMA პროცესები",
        "გაუქმება და მონაცემთა განადგურების რეკომენდაციები",
      ],
      ru: [
        "Спеки по стандартам (без «полочного» железа)",
        "ЗИП и процессы RMA",
        "Утилизация и уничтожение данных",
      ],
    },
  },
  "managed-it-services": {
    slug: "managed-it-services",
    category: "software",
    icon: "headset",
    title: {
      en: "Managed IT Services",
      ka: "მართვადი IT სერვისები",
      ru: "Управляемые IT‑услуги",
    },
    summary: {
      en: "End-user support, patching, M365/Google workspace hygiene, and reporting.",
      ka: "მომხმარებლის მხარდაჭერა, პაჩინგი, M365/Google workspace-ის ჰიგიენა და რეპორტინგი.",
      ru: "Поддержка пользователей, патчинг, гигиена M365/Google Workspace и отчётность.",
    },
    description: {
      en: "We operate your day-to-day IT with ticket SLAs, change windows, and quarterly business reviews. Leadership sees trends—not just closed tickets—so budgets and hiring stay ahead of pain points.",
      ka: "ვმართავთ ყოველდღიურ IT-ს ბილეთების SLA-ებით, ცვლილებების ფანჯრებით და კვარტალური ბიზნეს-რევიუებით. ხელმძღვანელობა ხედავს ტენდენციებს—არა მხოლოდ დახურულ ბილეთებს—რათა ბიუჯეტი და დაქირავება წინ იყოს პრობლემებზე.",
      ru: "Ведём повседневный IT с SLA по заявкам, окнами изменений и квартальными обзорами. Руководство видит тренды, а не только закрытые тикеты.",
    },
    highlights: {
      en: [
        "Defined P1–P4 response matrix",
        "Endpoint and identity hygiene playbooks",
        "Vendor coordination on your behalf",
      ],
      ka: [
        "განსაზღვრული P1–P4 რეაგირების მატრიცა",
        "საბოლოო წერტილისა და იდენტობის ჰიგიენის playbook-ები",
        "ვენდორებთან კოორდინაცია თქვენ სახელზე",
      ],
      ru: [
        "Матрица реакции P1–P4",
        "Playbook гигиены конечных точек и идентичности",
        "Координация вендоров от вашего имени",
      ],
    },
  },
  "cloud-migration": {
    slug: "cloud-migration",
    category: "software",
    icon: "cloud-upload",
    title: {
      en: "Cloud Migration",
      ka: "ღრუბლის მიგრაცია",
      ru: "Миграция в облако",
    },
    summary: {
      en: "Assessment, landing zone, lift-and-shift or refactor—with cost guardrails.",
      ka: "შეფასება, landing zone, lift-and-shift ან რეფაქტორინგი—ღირებულების საზღვრებით.",
      ru: "Оценка, landing zone, перенос или рефакторинг с контролем затрат.",
    },
    description: {
      en: "We map dependencies, right-size targets, and run cutovers with rollback drills. FinOps-friendly tagging and budgets are part of the delivery—not an afterthought.",
      ka: "ვუხატავთ დამოკიდებულებებს, ვარჩევთ სწორ ზომებს და ვატარებთ cutover-ებს rollback-ის სწავლით. FinOps-ზე ორიენტირებული ტეგირება და ბიუჯეტები მიწოდების ნაწილია—არა შემდგომი აზრი.",
      ru: "Картируем зависимости, подбираем размеры, проводим переключения с откатом. Теги и бюджеты FinOps — в поставке, а не потом.",
    },
    highlights: {
      en: [
        "RTO/RPO aligned runbooks",
        "Identity and secrets migration plan",
        "Cost anomaly alerts post-go-live",
      ],
      ka: [
        "RTO/RPO-თან შესაბამისი runbook-ები",
        "იდენტობისა და საიდუმლოების მიგრაციის გეგმა",
        "ღირებულების ანომალიების გაფრთხილებები go-live-ის შემდეგ",
      ],
      ru: [
        "Runbook под RTO/RPO",
        "План миграции идентичности и секретов",
        "Алерты по аномалиям затрат после запуска",
      ],
    },
  },
  cybersecurity: {
    slug: "cybersecurity",
    category: "software",
    icon: "shield",
    title: {
      en: "Cybersecurity",
      ka: "კიბერუსაფრთხოება",
      ru: "Кибербезопасность",
    },
    summary: {
      en: "Hardening, detection basics, IAM reviews, and tabletop exercises.",
      ka: "გამკაცრება, დეტექციის საფუძვლები, IAM რევიუები და tabletop სწავლები.",
      ru: "Усиление, базовый детект, обзоры IAM и учения.",
    },
    description: {
      en: "We prioritize controls by risk, implement MFA and conditional access patterns, tune logging for signal over noise, and rehearse incidents with your stakeholders. Compliance mappings are explicit, not implied.",
      ka: "ვაპრიორიტებთ კონტროლებს რისკის მიხედვით, ვაშვებთ MFA და პირობითი წვდომის მოდელებს, ვტიუნავთ ლოგირებას სიგნალზე და ვარჯიშებთ ინციდენტებს თქვენს stakeholder-ებთან. შესაბამისობის მაპინგი პირდაპირია.",
      ru: "Приоритизируем контроли по риску, внедряем MFA и условный доступ, настраиваем логи на сигнал и проводим учения. Соответствие формулируем явно.",
    },
    highlights: {
      en: [
        "Least-privilege IAM baselines",
        "EDR/XDR-ready endpoint posture",
        "Incident runbooks and comms templates",
      ],
      ka: [
        "IAM-ის უმცირესი პრივილეგიების ბაზლაინები",
        "EDR/XDR-მზად საბოლოო წერტილის პოსტურა",
        "ინციდენტის runbook-ები და კომუნიკაციის შაბლონები",
      ],
      ru: [
        "Базовые линии IAM с минимальными правами",
        "Постура конечных точек под EDR/XDR",
        "Runbook инцидентов и шаблоны коммуникаций",
      ],
    },
  },
};

export function getLocalizedService(slug: ServiceSlug, locale: Locale) {
  const s = servicesCatalog[slug];
  return {
    ...s,
    titleText: s.title[locale],
    summaryText: s.summary[locale],
    descriptionText: s.description[locale],
    highlightsText: s.highlights[locale],
  };
}

export function listServicesByCategory(
  category: "hardware" | "software",
  locale: Locale,
): { slug: ServiceSlug; title: string; summary: string; icon: ServiceVisualIcon }[] {
  return serviceSlugs
    .filter((slug) => servicesCatalog[slug].category === category)
    .map((slug) => {
      const s = servicesCatalog[slug];
      return {
        slug,
        title: s.title[locale],
        summary: s.summary[locale],
        icon: s.icon,
      };
    });
}
