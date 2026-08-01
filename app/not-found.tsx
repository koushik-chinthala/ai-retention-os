import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/marketing/logo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-ink px-6 text-center">
      <Logo />
      <div>
        <p className="font-mono text-sm text-signal-soft">404</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-white">
          This page isn't in our model
        </h1>
        <p className="mt-2 max-w-sm text-sm text-slate-400">
          The page you're looking for doesn't exist or may have moved.
        </p>
      </div>
      <Link href="/">
        <Button variant="signal">Back to home</Button>
      </Link>
    </div>
  );
}
