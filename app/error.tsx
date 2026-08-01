"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/marketing/logo";

export default function GlobalError({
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
    <html>
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ink px-6 text-center">
          <Logo />
          <div>
            <h1 className="font-display text-2xl font-semibold text-white">
              Something went wrong
            </h1>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              We hit an unexpected error loading this page. Your data is safe — try again.
            </p>
          </div>
          <Button variant="signal" onClick={() => reset()}>
            Try again
          </Button>
        </div>
      </body>
    </html>
  );
}
