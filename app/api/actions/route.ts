import { NextRequest, NextResponse } from "next/server";
import { actions, getCustomer } from "@/lib/data";
import type { ActionType, RetentionAction } from "@/types";

export async function GET() {
  const sorted = [...actions].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  return NextResponse.json({ actions: sorted });
}

const titleByType: Record<ActionType, string> = {
  email: "Personalized retention email",
  whatsapp: "WhatsApp check-in message",
  discount: "Loyalty discount offer",
  support_escalation: "Support escalation",
  csm_task: "CSM follow-up task",
};

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body?.customerId || !body?.type) {
    return NextResponse.json({ error: "customerId and type are required." }, { status: 400 });
  }

  const customer = getCustomer(body.customerId);
  if (!customer) {
    return NextResponse.json({ error: "Customer not found." }, { status: 404 });
  }

  const newAction: RetentionAction = {
    id: `act_${Math.random().toString(36).slice(2, 8)}`,
    customerId: customer.id,
    customerName: customer.name,
    type: body.type as ActionType,
    title: titleByType[body.type as ActionType] ?? "Retention action",
    description: body.description ?? "Triggered manually from the customer risk view.",
    status: "queued",
    impactEstimate: Math.round(customer.arr * 0.15),
    createdAt: new Date().toISOString(),
    completedAt: null,
    outcome: null,
  };

  // In-memory demo store: prepend so it shows up immediately in the feed.
  actions.unshift(newAction);

  return NextResponse.json({ action: newAction }, { status: 201 });
}
