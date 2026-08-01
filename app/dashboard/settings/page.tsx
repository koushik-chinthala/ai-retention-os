"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const integrations = [
  { name: "Stripe", detail: "Billing and subscription events", connected: true },
  { name: "Salesforce", detail: "CRM account and contact sync", connected: true },
  { name: "Zendesk", detail: "Support ticket sentiment signals", connected: false },
  { name: "WhatsApp Business", detail: "Automated retention messages", connected: false },
];

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="max-w-3xl space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Your profile and workspace details</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="full-name">Full name</Label>
                <Input id="full-name" defaultValue="Jordan Alvarez" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="workspace">Workspace name</Label>
                <Input id="workspace" defaultValue="Retention OS Demo" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="demo@retentionos.app" />
            </div>
            <div className="flex items-center gap-3">
              <Button type="submit" variant="signal">Save changes</Button>
              {saved && (
                <span className="flex items-center gap-1.5 text-sm text-safe">
                  <Check size={16} /> Saved
                </span>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose when Retention OS should alert you</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "An account moves into Critical risk", defaultChecked: true },
            { label: "A retention action completes", defaultChecked: true },
            { label: "Weekly portfolio risk summary", defaultChecked: false },
          ].map((item) => (
            <label key={item.label} className="flex items-center justify-between gap-4">
              <span className="text-sm text-ink">{item.label}</span>
              <input type="checkbox" defaultChecked={item.defaultChecked} className="h-4 w-4 rounded border-slate-300 text-signal focus:ring-signal" />
            </label>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Integrations</CardTitle>
          <CardDescription>Data sources feeding your risk model</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {integrations.map((i) => (
            <div key={i.name} className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5">
              <div>
                <p className="text-sm font-medium text-ink">{i.name}</p>
                <p className="text-xs text-slate-400">{i.detail}</p>
              </div>
              <Button size="sm" variant={i.connected ? "subtle" : "outline"}>
                {i.connected ? "Connected" : "Connect"}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
