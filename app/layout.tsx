import type { Metadata, Viewport } from "next";
import { Figtree, Lexend } from "next/font/google";
import { getPreviewRef, PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import { getSiteNav } from "@/lib/get-site-nav";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

// Figtree for text, as on the Navigate product and other EdCo sites; it has
// tabular figures (see globals.css). Lexend, the wordmark's typeface, for
// headings. next/font downloads both at build time and serves them from this
// site, so visitors' browsers never contact Google.
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const lexend = Lexend({ subsets: ["latin"], variable: "--font-lexend" });

// The site is designed in light colours only. Saying so stops browsers
// that darken pages automatically (Chrome's auto dark theme) from
// repainting it; a reader's own dark-mode extension or invert setting
// still applies, as it should. The browser bar matches the white header.
export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  // Absolute URLs for canonical links and social images. Vercel sets the
  // production domain; locally this falls back to the dev server.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3003",
  ),
  title: "Navigate | Preparing every young person for what comes next",
  description:
    "Navigate helps schools, colleges and councils give young people practical experience, show what they’ve achieved and take their next step into university, training or work.",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const nav = await getSiteNav(await getPreviewRef());

  return (
    <html lang="en-GB" className={`${figtree.variable} ${lexend.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only rounded-md bg-ink px-4 py-2 font-semibold text-white focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <div className="print:hidden"><SiteHeader nav={nav} /></div>
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <div className="print:hidden"><SiteFooter nav={nav} /></div>
      </body>
      <PrismicPreview repositoryName={repositoryName} />
    </html>
  );
}
