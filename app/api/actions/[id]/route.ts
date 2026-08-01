import { NextRequest, NextResponse } from "next/server";
import { actions } from "@/lib/data";

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json().catch(() => ({}));
  const action = actions.find((a) => a.id === params.id);

  if (!action) {
    return NextResponse.json({ error: "Action not found." }, { status: 404 });
  }

  if (body.status) action.status = body.status;
  if (body.status === "completed" && !action.completedAt) {
    action.completedAt = new Date().toISOString();
  }
  if (body.outcome) action.outcome = body.outcome;

  return NextResponse.json({ action });
}
