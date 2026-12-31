"use client";

import { useEffect } from "react";

// Browser default install prompt only. No custom dialog, no
// beforeinstallprompt interception: Chrome/any browser decides
// when to show its own install prompt. Manifest + service worker
// only make the site installable.
export function ServiceWorkerRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => undefined);
    }
  }, []);

  return null;
}
