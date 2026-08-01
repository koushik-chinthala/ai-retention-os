import { NextRequest, NextResponse } from "next/server";
import { customers } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tier = searchParams.get("tier");
  const q = searchParams.get("q")?.toLowerCase();

  let results = customers;

  if (tier && tier !== "all") {
    results = results.filter((c) => c.riskTier === tier);
  }
  if (q) {
    results = results.filter(
      (c) => c.name.toLowerCase().includes(q) || c.domain.toLowerCase().includes(q)
    );
  }

  results = [...results].sort((a, b) => b.churnProbability - a.churnProbability);

  return NextResponse.json({ customers: results });
}
