import Link from "next/link";
import type { ReactNode } from "react";
import { Bell, LayoutDashboard, LogOut, Menu, Pill, Search, Settings, Store, Stethoscope, UserRound, Users } from "./icons";
import { Card, IconButton } from "./ui";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
};

function Sidebar({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <aside className="hidden min-h-screen w-72 flex-col border-r border-slate-100 bg-white/90 px-5 py-6 backdrop-blur md:flex">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#22C55E] text-white shadow-[0_12px_30px_rgba(15,23,42,0.06)]">
          <Stethoscope className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">PharmaFlow</p>
          <p className="text-xs text-slate-500">{title}</p>
        </div>
      </div>

      <nav className="mt-8 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                item.active ? "bg-[#F0FDF4] text-[#166534]" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-[#DCFCE7] bg-[#F0FDF4] p-4">
        <p className="text-sm font-medium text-slate-900">Fast workflow</p>
        <p className="mt-1 text-xs leading-5 text-slate-600">Clean, operational, and built for quick daily actions.</p>
      </div>
    </aside>
  );
}

function MobileTopBar({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 bg-white px-4 py-4 md:hidden">
      <div>
        <p className="text-sm font-semibold text-slate-900">PharmaFlow</p>
        <p className="text-xs text-slate-500">{title}</p>
      </div>
      <button type="button" className="rounded-lg border border-slate-200 p-2 text-slate-600">
        <Menu className="h-4 w-4" />
      </button>
    </div>
  );
}

export function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const items: NavItem[] = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard, active: true },
    { label: "Pharmacies", href: "/admin/pharmacies", icon: Store },
    { label: "Settings", href: "/admin/settings", icon: Settings },
    { label: "Logout", href: "/admin/login", icon: LogOut },
  ];

  return (
    <div className="min-h-screen md:flex">
      <Sidebar title="Admin Dashboard" items={items} />
      <div className="flex min-h-screen flex-1 flex-col">
        <MobileTopBar title="Admin Dashboard" />
        <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
            <div>
              <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
              <p className="text-sm text-slate-500">Minimal medical admin workspace</p>
            </div>
            <div className="flex items-center gap-3">
              <button type="button" className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 md:inline-flex">
                <Search className="h-4 w-4" />
                Search
              </button>
              <IconButton icon={Bell} label="Notifications" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0FDF4] text-sm font-semibold text-[#166534]">AD</div>
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}

export function PharmacyShell({ title, children }: { title: string; children: ReactNode }) {
  const items: NavItem[] = [
    { label: "Dashboard", href: "/pharmacy", icon: LayoutDashboard, active: true },
    { label: "Medicines", href: "/pharmacy/medicines", icon: Pill },
    { label: "Profile", href: "/pharmacy/profile", icon: UserRound },
    { label: "Logout", href: "/pharmacy/login", icon: LogOut },
  ];

  return (
    <div className="min-h-screen md:flex">
      <Sidebar title="Pharmacy Portal" items={items} />
      <div className="flex min-h-screen flex-1 flex-col">
        <MobileTopBar title="Pharmacy Portal" />
        <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
            <div>
              <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
              <p className="text-sm text-slate-500">Fast workflow for daily medicine operations</p>
            </div>
            <div className="flex items-center gap-3">
              <IconButton icon={Bell} label="Notifications" />
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0FDF4] text-sm font-semibold text-[#166534]">PH</div>
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}

export function TopSearchRow({ placeholder = "Search..." }: { placeholder?: string }) {
  return (
    <Card className="flex items-center gap-3 px-4 py-3">
      <Search className="h-4 w-4 text-slate-400" />
      <input className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" placeholder={placeholder} />
    </Card>
  );
}