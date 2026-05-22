import type { ReactNode, SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, className = "", ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
      {children}
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return <IconBase {...props}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></IconBase>;
}

export function Building2(props: IconProps) {
  return <IconBase {...props}><path d="M4 20h16" /><path d="M6 20V6l6-2v16" /><path d="M14 20V4l4 2v14" /><path d="M8 10h2" /><path d="M8 14h2" /><path d="M16 10h2" /><path d="M16 14h2" /></IconBase>;
}

export function ShieldCheck(props: IconProps) {
  return <IconBase {...props}><path d="M12 3 20 6v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Z" /><path d="m9.5 12 1.8 1.8L15.5 10" /></IconBase>;
}

export function Sparkles(props: IconProps) {
  return <IconBase {...props}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></IconBase>;
}

export function Stethoscope(props: IconProps) {
  return <IconBase {...props}><path d="M6 4v6a6 6 0 0 0 12 0V4" /><path d="M6 4h3" /><path d="M15 4h3" /><path d="M18 10a4 4 0 0 1 4 4v1" /><path d="M22 15a3 3 0 0 1-3 3h-1" /><circle cx="5" cy="19" r="2" /><path d="M5 17v2" /></IconBase>;
}

export function Mail(props: IconProps) {
  return <IconBase {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></IconBase>;
}

export function Lock(props: IconProps) {
  return <IconBase {...props}><rect x="4" y="10" width="16" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></IconBase>;
}

export function Activity(props: IconProps) {
  return <IconBase {...props}><path d="M4 12h4l2-5 4 10 2-5h4" /></IconBase>;
}

export function FileUp(props: IconProps) {
  return <IconBase {...props}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M12 18v-7" /><path d="m9.5 13.5 2.5-2.5 2.5 2.5" /></IconBase>;
}

export function Pill(props: IconProps) {
  return <IconBase {...props}><path d="M8.5 7.5 16.5 15.5" /><path d="M14.5 5.5a4 4 0 1 1 5.7 5.7l-8.3 8.3a4 4 0 0 1-5.7-5.7l8.3-8.3Z" /></IconBase>;
}

export function Bell(props: IconProps) {
  return <IconBase {...props}><path d="M6 9a6 6 0 1 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9" /><path d="M10 20a2 2 0 0 0 4 0" /></IconBase>;
}

export function LayoutDashboard(props: IconProps) {
  return <IconBase {...props}><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="5" rx="2" /><rect x="13" y="10" width="8" height="11" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /></IconBase>;
}

export function LogOut(props: IconProps) {
  return <IconBase {...props}><path d="M10 17H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4" /><path d="m15 7 5 5-5 5" /><path d="M20 12H9" /></IconBase>;
}

export function Menu(props: IconProps) {
  return <IconBase {...props}><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></IconBase>;
}

export function Search(props: IconProps) {
  return <IconBase {...props}><circle cx="11" cy="11" r="6" /><path d="m20 20-3.5-3.5" /></IconBase>;
}

export function Settings(props: IconProps) {
  return <IconBase {...props}><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" /><path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a2 2 0 0 1-4 0v-.2a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a2 2 0 0 1 0-4h.2a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1a1 1 0 0 0 1.1.2 1 1 0 0 0 .6-.9V4a2 2 0 0 1 4 0v.2a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a1 1 0 0 0-.2 1.1 1 1 0 0 0 .9.6H20a2 2 0 0 1 0 4h-.2a1 1 0 0 0-.9.6Z" /></IconBase>;
}

export function Store(props: IconProps) {
  return <IconBase {...props}><path d="M3 9h18" /><path d="M5 9V5h14v4" /><path d="M6 9v11h12V9" /><path d="M9 20v-5h6v5" /></IconBase>;
}

export function UserRound(props: IconProps) {
  return <IconBase {...props}><circle cx="12" cy="8" r="4" /><path d="M4 20a8 8 0 0 1 16 0" /></IconBase>;
}

export function Users(props: IconProps) {
  return <IconBase {...props}><circle cx="9" cy="8" r="3" /><circle cx="17" cy="10" r="2.5" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M14 20a5 5 0 0 1 7 0" /></IconBase>;
}

export function Edit3(props: IconProps) {
  return <IconBase {...props}><path d="m12 20 7-7-2-2-7 7v2h2Z" /><path d="m14.5 5.5 2 2" /><path d="M3 21h18" /></IconBase>;
}

export function Slash(props: IconProps) {
  return <IconBase {...props}><path d="M5 19 19 5" /></IconBase>;
}

export function MoreVertical(props: IconProps) {
  return <IconBase {...props}><circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" /></IconBase>;
}

export function Plus(props: IconProps) {
  return <IconBase {...props}><path d="M12 5v14" /><path d="M5 12h14" /></IconBase>;
}

export function PackageOpen(props: IconProps) {
  return <IconBase {...props}><path d="m3 9 9-5 9 5-9 5-9-5Z" /><path d="M3 9v6l9 5 9-5V9" /><path d="M12 14v6" /></IconBase>;
}

export function Trash2(props: IconProps) {
  return <IconBase {...props}><path d="M4 7h16" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M6 7l1 13h10l1-13" /><path d="M9 7V4h6v3" /></IconBase>;
}

export function TriangleAlert(props: IconProps) {
  return <IconBase {...props}><path d="m12 4 9 16H3L12 4Z" /><path d="M12 9v4" /><path d="M12 17h.01" /></IconBase>;
}

export function FlaskConical(props: IconProps) {
  return <IconBase {...props}><path d="M10 2h4" /><path d="M11 2v6l-6 10a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-6-10V2" /><path d="M8 14h8" /></IconBase>;
}

export function Phone(props: IconProps) {
  return <IconBase {...props}><path d="M5 4h4l2 5-3 2c1.5 3 3.5 5 6 6l2-3 5 2v4c0 1.1-.9 2-2 2C10.3 22 2 13.7 2 4c0-1.1.9-2 2-2h1Z" /></IconBase>;
}

export function MapPinned(props: IconProps) {
  return <IconBase {...props}><path d="M12 21s6-4.5 6-10a6 6 0 0 0-12 0c0 5.5 6 10 6 10Z" /><circle cx="12" cy="11" r="2" /></IconBase>;
}