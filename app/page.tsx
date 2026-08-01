import Link from "next/link";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { RiskFeed } from "@/components/marketing/risk-feed";
import { Button } from "@/components/ui/button";
import {
  BrainCircuit,
  MessageSquareText,
  Percent,
  Radar,
  RefreshCcw,
  Workflow,
} from "lucide-react";

const capabilities = [
  {
    icon: Radar,
    title: "Predict",
    body: "A model trained on product usage, billing events, and support signals scores every account daily, weeks before churn becomes visible in revenue.",
  },
  {
    icon: BrainCircuit,
    title: "Explain",
    body: "Every score comes with a ranked list of contributing reasons — the specific behaviors driving the risk, not a black-box number.",
  },
  {
    icon: Percent,
    title: "Quantify",
    body: "Risk is translated into ARR at risk immediately, so your team can prioritize the accounts that matter most to the business.",
  },
  {
    icon: Workflow,
    title: "Act",
    body: "Recommended playbooks trigger real actions — emails, WhatsApp messages, discount offers, or a task for your CSM — without manual setup.",
  },
  {
    icon: MessageSquareText,
    title: "Personalize",
    body: "Every outreach is generated from the actual reason an account is at risk, not a generic template blasted to your whole book.",
  },
  {
    icon: RefreshCcw,
    title: "Learn",
    body: "Outcomes feed back into the model. Playbooks that save accounts get recommended more; ones that don't get retired automatically.",
  },
];

const steps = [
  {
    step: "Connect",
    title: "Connect your data in an afternoon",
    body: "Pull in product usage, billing, and support data through our native integrations or a lightweight event API. No data warehouse required.",
  },
  {
    step: "Score",
    title: "Every account gets a live risk score",
    body: "Within 48 hours, your book of business is scored and segmented by risk tier, with reasons attached to every score.",
  },
  {
    step: "Act",
    title: "Approve or automate the response",
    body: "Turn on autopilot for low-risk saves, or route high-value accounts to your CS team with a recommended playbook attached.",
  },
  {
    step: "Improve",
    title: "Watch retention compound",
    body: "Track which actions actually moved the needle, broken down by segment, plan, and reason — so next quarter's playbooks get sharper.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-ink">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-gradient bg-grid">
        <div className="container-page grid gap-14 py-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:py-28">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
              <span className="h-1.5 w-1.5 rounded-full bg-safe" />
              Now scoring accounts in real time
            </div>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-[3.2rem]">
              Know which customers are leaving —{" "}
              <span className="text-signal-soft">before they tell you.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-300">
              Retention OS predicts churn account by account, explains exactly why it's happening,
              and automatically runs the retention play that fits — email, WhatsApp, a discount, or
              a task for your team. Built for B2B SaaS companies that can't afford to find out too late.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/sign-up">
                <Button variant="signal" size="lg">Start free trial</Button>
              </Link>
              <Link href="/pricing">
                <Button variant="outline" size="lg" className="border-white/15 bg-transparent text-white hover:bg-white/5">
                  See pricing
                </Button>
              </Link>
            </div>
            <p className="mt-5 text-sm text-slate-500">
              14-day free trial. No credit card required. Cancel anytime.
            </p>
          </div>
          <RiskFeed />
        </div>
      </section>

      {/* Capabilities */}
      <section id="product" className="bg-paper py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wide text-signal">The product</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
              A retention system, not another dashboard
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Most churn tools stop at a score. Retention OS closes the loop — from prediction to
              explanation to action to outcome — so retention becomes a running system, not a
              monthly report someone reads and forgets.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <div key={c.title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-signal/10 text-signal">
                  <c.icon size={20} strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-ink py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wide text-signal-soft">How it works</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              Live in an afternoon, compounding by next quarter
            </h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-ink-soft p-7">
                <p className="font-mono text-xs text-signal-soft">{s.step}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stat strip */}
      <section className="bg-paper py-20">
        <div className="container-page grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-4xl font-semibold text-ink">30–45 days</p>
            <p className="mt-2 text-sm text-slate-500">
              Typical early-warning window before an at-risk account would otherwise churn silently.
            </p>
          </div>
          <div>
            <p className="font-display text-4xl font-semibold text-ink">4 channels</p>
            <p className="mt-2 text-sm text-slate-500">
              Email, WhatsApp, discount offers, and support escalation — triggered automatically or with one click.
            </p>
          </div>
          <div>
            <p className="font-display text-4xl font-semibold text-ink">Every account</p>
            <p className="mt-2 text-sm text-slate-500">
              Scored daily, not sampled — so nothing slips through between quarterly business reviews.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-24">
        <div className="container-page">
          <div className="rounded-3xl bg-signal-gradient px-8 py-16 text-center sm:px-16">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Put a number on the revenue you're about to lose.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">
              Connect your data and see your first risk report today — which accounts, how much ARR, and why.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Link href="/sign-up">
                <Button size="lg" className="bg-white text-signal hover:bg-white/90">
                  Start free trial
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
