import Link from "next/link";
import { Logo } from "@/components/marketing/logo";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink">
      <div className="container-page flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-3 text-sm text-slate-400">
            The retention layer for B2B SaaS teams — predict churn, understand it, and act on it automatically.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Product</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/#product" className="hover:text-white">How it works</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/sign-up" className="hover:text-white">Start free trial</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/#" className="hover:text-white">About</Link></li>
              <li><Link href="/#" className="hover:text-white">Security</Link></li>
              <li><Link href="/#" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Account</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/sign-in" className="hover:text-white">Sign in</Link></li>
              <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-6">
        <p className="container-page text-xs text-slate-500">
          © 2026 Retention OS, Inc. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
