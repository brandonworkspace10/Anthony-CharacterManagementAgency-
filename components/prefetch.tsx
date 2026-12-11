"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { acts } from "@/lib/acts";

const ROUTES = ["/", "/talent", "/book", "/join", ...acts.map((a) => `/talent/${a.slug}`)];

/** Warms every main route once the browser is idle so taps navigate instantly. */
export function PrefetchRoutes() {
  const router = useRouter();
  useEffect(() => {
    const run = () => ROUTES.forEach((r) => router.prefetch(r));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 1200);
    return () => clearTimeout(t);
  }, [router]);
  return null;
}
