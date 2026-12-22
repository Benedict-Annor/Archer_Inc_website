import type { Metadata, Viewport } from "next";
import { DM_Sans, Inter, Montserrat } from "next/font/google";
import { bootScript } from "@/lib/boot";
import "./globals.css";
import "./till.css";

const montserrat = Montserrat({ subsets: ["latin"], weight: "700", variable: "--font-montserrat" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", preload: false });

const title = "Archer Incorporated, software studio in Kumasi, Ghana";
const description =
  "A software studio in Kumasi, Ghana. Point us at the problem and we build the software that solves it: ARcash, Archer POS, Hills Educational Consult, LBC Teens, Lotnis and more.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Archer Incorporated" }],
  openGraph: { title, description, siteName: "Archer Incorporated", locale: "en_GH", type: "website" },
};

export const viewport: Viewport = { themeColor: "#07121E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // The boot script adds attributes to <html> before React loads, so React is told not to compare them.
    <html lang="en-GH" className={`${montserrat.variable} ${inter.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
