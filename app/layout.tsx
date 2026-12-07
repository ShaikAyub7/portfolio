import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import SiteNav from "@/components/SiteNav";

const title = "Shaik Ayub | Frontend Developer";
const description =
  "Frontend developer from Hyderabad building fast, readable interfaces with React, Next.js and TypeScript. See projects, skills and how to get in touch.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shaik-ayub.vercel.app"),
  title,
  description,
  openGraph: { title, description, type: "website", url: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-accent focus:px-3 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main" tabIndex={-1}>{children}</main>
      </body>
    </html>
  );
}
