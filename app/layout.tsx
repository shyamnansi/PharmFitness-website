import type { Metadata, Viewport } from "next";
import { Anton, Hanken_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-text", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-logo", display: "swap" });

const description =
  "One-to-one online nutrition and training coaching from Shyam Nansi: registered pharmacist, certified nutritionist and PFCA Level 3 personal trainer.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pharmfitness.co.uk"),
  title: { default: "Pharm Fitness · Online coaching with Shyam Nansi", template: "%s · Pharm Fitness" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pharm Fitness · Build the body you deserve",
    description,
    url: "/",
    siteName: "Pharm Fitness",
    images: [{ url: "/images/hero.jpg", width: 2400, height: 1600 }],
    locale: "en_GB",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0a0a0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${hanken.variable} ${anton.variable}`} data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
