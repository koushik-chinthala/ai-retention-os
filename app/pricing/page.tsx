import Link from "next/link";
import { Navbar } from "@/components/marketing/navbar";
import { Footer } from "@/components/marketing/footer";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: "$249",
    period: "/month",
    description: "For early-stage teams who need to see where the risk is.",
    features: [
      "Up to 200 tracked accounts",
      "Daily churn scoring",
      "Risk reasons on every account",
      "Email retention actions",
      "1 team seat",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    id: "growth",
    name: "Growth",
    price: "$799",
    period: "/month",
    description: "For teams ready to automate retention, not just monitor it.",
    features: [
      "Up to 1,500 tracked accounts",
      "Everything in Starter",
      "Email + WhatsApp automation",
      "Discount offer automation",
      "Recommended playbooks",
      "5 team seats",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: "$2,100",
    period: "/month",
    description: "For revenue teams running retention as a core motion.",
    features: [
      "Unlimited tracked accounts",
      "Everything in Growth",
      "Support escalation automation",
      "Custom risk model tuning",
      "Outcome analytics & playbook ROI",
      "Unlimited team seats",
      "Dedicated onboarding",
    ],
    cta: "Talk to sales",
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-ink">
      <Navbar />
      <section className="bg-ink-gradient bg-grid py-20">
        <div className="container-page text-center">
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            Pricing that scales with your book of business
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
            Every plan includes prediction and explanation. Automation channels expand as you grow.
            No setup fees, no long-term contracts on Starter or Growth.
          </p>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="container-page grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={
                plan.highlighted
                  ? "relative flex flex-col rounded-3xl bg-ink p-8 text-white shadow-card-hover lg:-translate-y-3"
                  : "flex flex-col rounded-3xl border border-slate-100 bg-white p-8 shadow-card"
              }
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-8 rounded-full bg-signal px-3 py-1 text-xs font-medium text-white">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
              <p className={plan.highlighted ? "mt-2 text-sm text-slate-300" : "mt-2 text-sm text-slate-500"}>
                {plan.description}
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold">{plan.price}</span>
                <span className={plan.highlighted ? "text-sm text-slate-400" : "text-sm text-slate-400"}>
                  {plan.period}
                </span>
              </div>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      size={16}
                      className={plan.highlighted ? "mt-0.5 shrink-0 text-signal-soft" : "mt-0.5 shrink-0 text-signal"}
                    />
                    <span className={plan.highlighted ? "text-slate-200" : "text-slate-600"}>{f}</span>
                  </li>
                ))}
              </ul>
              <form action="/api/stripe/checkout" method="POST" className="mt-8">
                <input type="hidden" name="plan" value={plan.id} />
                <Button
                  type="submit"
                  variant={plan.highlighted ? "signal" : "outline"}
                  className="w-full"
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </form>
            </div>
          ))}
        </div>
        <p className="container-page mt-10 text-center text-sm text-slate-500">
          Need a custom contract, procurement review, or a plan above 5,000 accounts?{" "}
          <Link href="/#" className="text-signal underline underline-offset-2">
            Talk to our team
          </Link>
          .
        </p>
      </section>

      <Footer />
    </div>
  );
}
