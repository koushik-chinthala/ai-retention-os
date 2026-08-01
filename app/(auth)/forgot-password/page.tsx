"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthShell } from "@/components/marketing/auth-shell";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulated network delay — swap for a real Supabase/Clerk password-reset call.
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSent(true);
  }

  return (
    <AuthShell
      title="Reset your password"
      subtitle="We'll send a reset link to your work email."
      footer={
        <Link href="/sign-in" className="font-medium text-signal">
          Back to sign in
        </Link>
      }
    >
      {sent ? (
        <div className="flex flex-col items-start gap-3 rounded-xl bg-safe/10 p-4">
          <CheckCircle2 className="text-safe" size={22} />
          <p className="text-sm text-ink">
            If an account exists for <span className="font-medium">{email}</span>, a reset link is on its way.
            Check your inbox in the next few minutes.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <Label htmlFor="email">Work email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="you@company.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <Button type="submit" variant="signal" size="lg" className="w-full" disabled={loading}>
            {loading ? <Loader2 size={16} className="animate-spin" /> : "Send reset link"}
          </Button>
        </form>
      )}
    </AuthShell>
  );
}
