import type { NextConfig } from "next";

const apiOrigin = (() => {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SNP_API_URL ?? "");
    return url.protocol === "https:" ? ` ${url.origin}` : "";
  } catch {
    return "";
  }
})();

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Content-Security-Policy",
    value: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: blob: https:; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self'${apiOrigin}; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'self'; upgrade-insecure-requests`,
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: { optimizePackageImports: ["@keyline-icons/react"] },
  images: {
    formats: ["image/webp"],
    qualities: [75, 82],
    deviceSizes: [390, 640, 828, 1080, 1200, 1600],
    imageSizes: [48, 64, 96, 128, 256, 384, 512],
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      { source: "/about", destination: "/about-snp", statusCode: 301 },
      { source: "/academics", destination: "/academics-snp", statusCode: 301 },
      { source: "/admissions", destination: "/admissions-snp", statusCode: 301 },
      { source: "/book-tour", destination: "/book-tour-snp", statusCode: 301 },
      { source: "/campus-view", destination: "/campus-snp", statusCode: 301 },
      { source: "/contact", destination: "/contact-snp", statusCode: 301 },
      { source: "/facilities-partnerships", destination: "/facilities-snp", statusCode: 301 },
      { source: "/key-stages", destination: "/key-stages-snp", statusCode: 301 },
      { source: "/library", destination: "/library-snp", statusCode: 301 },
      { source: "/policy", destination: "/policy-snp", statusCode: 301 },
      { source: "/privacy", destination: "/privacy-snp", statusCode: 301 },
      { source: "/school-calendar", destination: "/school-calendar-snp", statusCode: 301 },
      { source: "/shop", destination: "/shop-snp", statusCode: 301 },
      { source: "/student-life", destination: "/student-life-snp", statusCode: 301 },
      { source: "/privacy-policy", destination: "/privacy-snp", statusCode: 301 },
      { source: "/terms-of-service", destination: "/policy-snp", statusCode: 301 },
      { source: "/school-policy", destination: "/policy-snp", statusCode: 301 },
      { source: "/website-terms", destination: "/policy-snp", statusCode: 301 },
      { source: "/school-privacy", destination: "/privacy-snp", statusCode: 301 },
      { source: "/website-privacy", destination: "/privacy-snp", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        source: "/images/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/icons/(.*)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:file(favicon.png|apple-icon.png)",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
