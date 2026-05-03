import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Metric Tracker — Track MRR, CAC & LTV in One Place",
  description: "Connect Stripe, Google Analytics, and more. Track your key startup metrics — MRR, CAC, LTV — from a single clean dashboard."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="09ec4d65-9aa1-49ef-abf0-8bdd9cc86c95"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
