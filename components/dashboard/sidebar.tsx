"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/marketing/logo";
import {
  LayoutDashboard,
  Users,
  Workflow,
  Settings,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/customers", label: "Customers", icon: Users },
  { href: "/dashboard/automations", label: "Automations", icon: Workflow },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-100 bg-white lg:flex">
      <div className="flex h-16 items-center px-6">
        <Logo dark />
      </div>
      <nav className="flex-1 space-y-1 px-3 py-2">
        {nav.map((item) => {
          const active = item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-signal/10 text-signal" : "text-slate-500 hover:bg-slate-50 hover:text-ink"
              )}
              aria-current={active ? "page" : undefined}
            >
              <item.icon size={18} strokeWidth={2} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-slate-100 p-4">
        <div className="rounded-xl bg-slate-50 p-3.5">
          <p className="text-xs font-medium text-ink">Growth plan</p>
          <p className="mt-1 text-xs text-slate-400">1,240 / 1,500 accounts tracked</p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-[83%] rounded-full bg-signal" />
          </div>
        </div>
      </div>
    </aside>
  );
}
