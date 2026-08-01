import Link from "next/link";
import { Logo } from "@/components/marketing/logo";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-between bg-ink-gradient bg-grid p-8 lg:p-12">
        <Link href="/">
          <Logo />
        </Link>
        <div className="max-w-md">
          <p className="font-display text-2xl font-semibold leading-snug text-white">
            Every risk score ships with the reasons behind it.
          </p>
          <p className="mt-4 text-sm text-slate-400">
            No black-box numbers — your team sees exactly what's driving each account toward churn,
            so retention work starts with evidence instead of a guess.
          </p>
        </div>
        <p className="text-xs text-slate-500">© 2026 Retention OS, Inc.</p>
      </div>
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
          <p className="mt-2 text-sm text-slate-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-6 text-sm text-slate-500">{footer}</div>
        </div>
      </div>
    </div>
  );
}
