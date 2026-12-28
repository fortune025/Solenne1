"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string | undefined;
  remove: (id: string) => void;
};

/** Cloudflare Turnstile. A token works once, so remount this after a failed attempt. */
export function SpamCheck({
  siteKey,
  onToken,
}: {
  siteKey: string;
  onToken: (token: string) => void;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = container.current;
    const turnstile = (window as { turnstile?: Turnstile }).turnstile;
    if (!ready || !element || !turnstile) return;
    const id = turnstile.render(element, {
      sitekey: siteKey,
      theme: "light",
      size: element.clientWidth < 300 ? "compact" : "flexible",
      callback: (token: string) => {
        setFailed(false);
        onToken(token);
      },
      "expired-callback": () => onToken(""),
      "error-callback": () => {
        onToken("");
        setFailed(true);
        return true;
      },
    });
    return () => {
      onToken("");
      if (id) turnstile.remove(id);
    };
  }, [ready, siteKey, onToken]);

  return (
    <div>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
        onError={() => setFailed(true)}
      />
      <div ref={container} className="min-h-17" />
      {failed && (
        <p role="alert" className="mt-2 text-error">
          The spam check couldn&apos;t load. Check your connection or ad blocker, then refresh the
          page.
        </p>
      )}
    </div>
  );
}
