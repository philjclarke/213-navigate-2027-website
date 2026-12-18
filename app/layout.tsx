import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import "./globals.css";

// The brief asks for a self-hosted humanist grotesk such as Inter.
// next/font downloads it at build time and serves it from this site.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Navigate | Preparing every young person for what comes next",
  description:
    "Navigate helps schools, colleges and councils give young people practical experience, show what they’ve achieved and take their next step into university, training or work.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body className="font-sans antialiased">
        <main>{children}</main>
      </body>
      <PrismicPreview repositoryName={repositoryName} />
    </html>
  );
}
