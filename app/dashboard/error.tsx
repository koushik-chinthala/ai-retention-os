"use client";

import { useEffect } from "react";
import { AlertOctagon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-white px-6 py-20 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-risk/10 text-risk">
        <AlertOctagon size={22} />
      </div>
      <h2 className="mt-4 font-display text-lg font-semibold text-ink">
        This view didn't load
      </h2>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        Something went wrong pulling this data. This doesn't affect your account or your risk scores — try again.
      </p>
      <Button className="mt-6" variant="signal" onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}
