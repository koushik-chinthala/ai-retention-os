import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const invoices = [
  { id: "INV-2026-07", date: "2026-07-01", amount: "$799.00", status: "Paid" },
  { id: "INV-2026-06", date: "2026-06-01", amount: "$799.00", status: "Paid" },
  { id: "INV-2026-05", date: "2026-05-01", amount: "$799.00", status: "Paid" },
];

export default function BillingPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Current plan</CardTitle>
          <CardDescription>Manage your subscription and usage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-2xl font-semibold text-ink">Growth plan</p>
              <p className="mt-1 text-sm text-slate-500">$799/month · renews September 1, 2026</p>
            </div>
            <form action="/api/stripe/checkout" method="POST">
              <input type="hidden" name="plan" value="scale" />
              <Button variant="signal" type="submit">Upgrade to Scale</Button>
            </form>
          </div>
          <div className="mt-6">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Tracked accounts</span>
              <span className="font-mono tabular text-ink">1,240 / 1,500</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[83%] rounded-full bg-signal" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Payment method</CardTitle>
          <CardDescription>Billed automatically each month</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-14 items-center justify-center rounded-md bg-ink text-[10px] font-semibold text-white">
              VISA
            </div>
            <p className="text-sm text-slate-600">Ending in 4242 · Expires 08/29</p>
          </div>
          <Button variant="outline" size="sm">Update</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoice history</CardTitle>
          <CardDescription>Download past invoices for your records</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {invoices.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5">
              <div>
                <p className="text-sm font-medium text-ink">{inv.id}</p>
                <p className="text-xs text-slate-400">{new Date(inv.date).toLocaleDateString()} · {inv.amount}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-safe/10 px-2.5 py-1 text-xs font-medium text-safe">{inv.status}</span>
                <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-ink" aria-label={`Download ${inv.id}`}>
                  <Download size={16} />
                </button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
