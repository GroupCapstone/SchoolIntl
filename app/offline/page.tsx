import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Offline",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <section className="pwa-offline">
      <h1>You are offline</h1>
      <p>SNP International School will open again when your internet returns.</p>
      <Link prefetch={false} href="/">Try again</Link>
    </section>
  );
}
