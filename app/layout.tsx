import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import { getPreviewRef, PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import { getSiteNav } from "@/lib/get-site-nav";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

// Lexend, the typeface of the Navigate wordmark. next/font downloads it at
// build time and serves it from this site, so visitors' browsers never
// contact Google.
const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });

export const metadata: Metadata = {
  title: "Navigate | Preparing every young person for what comes next",
  description:
    "Navigate helps schools, colleges and councils give young people practical experience, show what they’ve achieved and take their next step into university, training or work.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const nav = await getSiteNav(await getPreviewRef());

  return (
    <html lang="en-GB" className={lexend.variable}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only rounded-md bg-ink px-4 py-2 font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <SiteHeader nav={nav} />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <SiteFooter nav={nav} />
      </body>
      <PrismicPreview repositoryName={repositoryName} />
    </html>
  );
}
