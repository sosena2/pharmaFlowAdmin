import Link from "next/link";
import { ArrowRight, Building2, ShieldCheck, Sparkles } from "lucide-react";

const portalCards = [
  {
    title: "Admin Dashboard",
    description: "Manage pharmacies, review activity, and keep the network organized.",
    href: "/admin/login",
    icon: ShieldCheck,
  },
  {
    title: "Pharmacy Portal",
    description: "Track stock, add medicines quickly, and keep operations fast.",
    href: "/pharmacy/login",
    icon: Building2,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-8 md:px-8 md:py-12">
      <section className="mx-auto flex max-w-6xl flex-col overflow-hidden rounded-4xl border border-white/70 bg-white/70 shadow-[0_12px_30px_rgba(15,23,42,0.06)] backdrop-blur">
        <div className="grid gap-8 p-6 md:p-10 lg:grid-cols-[1fr_1.05fr] lg:p-14">
          <div className="flex flex-col justify-center space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCFCE7] bg-[#F0FDF4] px-4 py-2 text-sm text-[#166534]">
              <Sparkles className="h-4 w-4" />
              PharmaFlow Design System
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#15803D]">Green medical theme</p>
              <h1 className="max-w-xl font-(family-name:--font-poppins) text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">
                Clean dashboards for medical operations.
              </h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/admin/login" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#22C55E] px-5 py-3 text-sm font-medium text-white shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition hover:bg-[#16A34A]">
                Open Admin Login
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/pharmacy/login" className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#DCFCE7] bg-[#F0FDF4] px-5 py-3 text-sm font-medium text-[#166534] transition hover:bg-[#DCFCE7]">
                Open Pharmacy Login
              </Link>
            </div>
          </div>

          <div className="grid gap-4 rounded-[1.75rem] border border-[#DCFCE7] bg-[#F0FDF4]/60 p-4 md:p-6 glass-grid">
            <div className="grid gap-4 md:grid-cols-2">
              {portalCards.map((portal) => {
                const Icon = portal.icon;
                return (
                  <Link key={portal.title} href={portal.href} className="group rounded-2xl border border-white/80 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_34px_rgba(15,23,42,0.08)]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="rounded-2xl bg-[#F0FDF4] p-3 text-[#16A34A]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-300 transition group-hover:text-[#16A34A]" />
                    </div>
                    <h2 className="mt-5 text-lg font-semibold text-slate-900">{portal.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-500">{portal.description}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
