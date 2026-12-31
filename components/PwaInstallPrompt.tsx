"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const SESSION_KEY = "snp-pwa-install-dismissed-session";

function isStandalone() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function isIos() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent);
}

export function PwaInstallPrompt() {
  const [open, setOpen] = useState(false);
  const [canInstall, setCanInstall] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const deferredPrompt = useRef<BeforeInstallPromptEvent | null>(null);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Session storage can be unavailable in private browsing.
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    const demo = new URLSearchParams(window.location.search).get("install") === "demo";

    if ("serviceWorker" in navigator && (process.env.NODE_ENV === "production" || demo)) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => undefined);
    }

    if (!demo) {
      if (isStandalone()) return;
      try {
        if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      } catch {
        // Continue: dismiss still closes for this page view.
      }
    }

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      deferredPrompt.current = event as BeforeInstallPromptEvent;
      setCanInstall(true);
      setOpen(true);
    };
    const onInstalled = () => {
      deferredPrompt.current = null;
      setCanInstall(false);
      dismiss();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener("keydown", onKeyDown);

    // Recommend on every new visit/session. Chrome may fire
    // beforeinstallprompt first; Safari/Firefox get manual steps below.
    const timer = window.setTimeout(() => {
      if (demo) setCanInstall(true);
      setShowIosHelp(isIos());
      setOpen(true);
    }, demo ? 300 : 1800);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss]);

  if (!open) return null;

  const install = async () => {
    const promptEvent = deferredPrompt.current;
    if (!promptEvent) return;
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    deferredPrompt.current = null;
    setCanInstall(false);
    if (choice.outcome === "accepted") {
      dismiss();
    }
  };

  return (
    <dialog open className="pwa-install" aria-modal="false" aria-labelledby="pwa-install-title" aria-describedby="pwa-install-text">
      <button type="button" className="pwa-install-close" onClick={dismiss} aria-label="Close install recommendation">
        ×
      </button>
      {/* Logo untouched: no ring, border, shadow, background, or frame. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pwa-install-logo" src={site.logo} alt="" width={64} height={64} />
      <div className="pwa-install-copy">
        <p className="pwa-install-kicker">Recommended</p>
        <h2 id="pwa-install-title">Install the SNP app</h2>
        <p id="pwa-install-text">
          Add SNP International School to your home screen for faster opening. Free to install, no payment.
        </p>
        {!canInstall && (
          <p className="pwa-install-help">
            {showIosHelp
              ? "Tap Share, then Add to Home Screen."
              : "Open your browser menu, then choose Install app or Add to Home Screen."}
          </p>
        )}
      </div>
      <div className="pwa-install-actions">
        <button type="button" className="pwa-install-later" onClick={dismiss}>
          Not now
        </button>
        {canInstall && (
          <button type="button" className="pwa-install-now" onClick={install}>
            Install app
          </button>
        )}
      </div>
    </dialog>
  );
}
