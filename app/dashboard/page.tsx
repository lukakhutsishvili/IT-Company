import { site } from "@/constants";

/**
 * Placeholder for the future private client portal (auth + tenant UI).
 * Routed outside `[locale]`; middleware does not apply locale prefix here.
 */
export default function DashboardPage() {
  return (
    <main className="rounded-xl border border-slate-800 bg-slate-900/40 p-8">
      <h1 className="text-xl font-semibold text-white">Client portal</h1>
      <p className="mt-2 text-sm text-slate-400">
        {site.name} — authenticated area reserved for future releases.
      </p>
    </main>
  );
}
