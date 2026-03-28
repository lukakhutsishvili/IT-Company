/**
 * Non-translated site configuration (URLs, physical office, social URLs).
 * Marketing copy lives in `messages/*`.
 */

export const site = {
  name: "NexusTech Solutions",
  url: "https://example.com",
  /** Default Open Graph locale */
  ogLocale: "en_US",
} as const;

export const office = {
  addressLines: ["123 Tech Row", "Suite 400", "Johannesburg, 2000", "South Africa"],
  phone: "+27 11 555 0199",
  email: "hello@nexustech.example",
} as const;

export const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" as const },
  { name: "GitHub", href: "https://github.com", icon: "github" as const },
  { name: "X", href: "https://x.com", icon: "x" as const },
] as const;
