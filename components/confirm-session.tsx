"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function ConfirmSession({ sessionId }: { sessionId?: string }) {
  const router = useRouter();
  useEffect(() => {
    if (!sessionId) return;
    let stopped = false;
    fetch("/api/checkout/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    }).finally(() => {
      if (!stopped) router.refresh();
    });
    return () => {
      stopped = true;
    };
  }, [sessionId, router]);
  return null;
}
