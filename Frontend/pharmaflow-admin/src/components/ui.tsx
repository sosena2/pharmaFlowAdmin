import Link from "next/link";
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactElement, ReactNode, TextareaHTMLAttributes } from "react";
import type { IconProps } from "./icons";
import { ArrowRight } from "./icons";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  href?: string;
};

export function Button({ children, variant = "primary", href, className = "", ...props }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-[#22C55E] text-white hover:bg-[#16A34A] shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
      : variant === "secondary"
        ? "bg-[#F0FDF4] text-[#166534] hover:bg-[#DCFCE7]"
        : variant === "danger"
          ? "border border-red-200 text-red-600 hover:bg-red-50"
          : "border border-slate-200 text-slate-700 hover:bg-slate-50";

  const base = `inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${styles} ${className}`;

  if (href) {
    return (
      <Link href={href} className={base}>
        {children}
        <ArrowRight className="h-4 w-4" />
      </Link>
    );
  }

  return (
    <button type={props.type ?? "button"} className={base} {...props}>
      {children}
    </button>
  );
}

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return <div className={`rounded-2xl border border-slate-100 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.06)] ${className}`}>{children}</div>;
}

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#22C55E] focus:ring-4 focus:ring-[#DCFCE7] ${className}`}
    />
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className = "", ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#22C55E] focus:ring-4 focus:ring-[#DCFCE7] ${className}`}
    />
  );
}

export function Badge({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "gray" | "yellow" | "red" }) {
  const styles =
    tone === "green"
      ? "bg-[#DCFCE7] text-[#166534]"
      : tone === "yellow"
        ? "bg-amber-100 text-amber-800"
        : tone === "red"
          ? "bg-red-100 text-red-700"
          : "bg-slate-100 text-slate-700";

  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${styles}`}>{children}</span>;
}

export function StatCard({ title, value, icon: Icon }: { title: string; value: string; icon: (props: IconProps) => ReactElement }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
        </div>
        <div className="rounded-2xl bg-[#F0FDF4] p-3 text-[#16A34A]">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#15803D]">PharmaFlow</p>
        <h1 className="mt-2 font-(family-name:--font-poppins) text-3xl font-semibold tracking-tight text-slate-900">{title}</h1>
        {subtitle ? <p className="mt-2 max-w-2xl text-sm text-slate-500">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </div>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
    </div>
  );
}

export function IconButton({ icon: Icon, label }: { icon: (props: IconProps) => ReactElement; label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-[#DCFCE7] hover:bg-[#F0FDF4] hover:text-[#166534]"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

export function ModalShell({
  title,
  description,
  children,
  onClose,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/30 px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
            {description ? <p className="mt-1 text-sm text-slate-500">{description}</p> : null}
          </div>
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">
            Close
          </button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}