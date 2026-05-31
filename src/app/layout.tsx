import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mona Glamping Caravan Suites | Seferihisar İzmir",
  description: "Seferihisar Sığacık'ta doğayla baş başa lüks glamping ve premium karavan suitleri ile sakin, huzurlu ve premium bir Mediterranean yavaş yaşam deneyimi.",
  keywords: ["glamping", "seferihisar glamping", "sığacık glamping", "izmir butik otel", "lüks karavan tatili", "mona glamping", "slow living", "doğa tatili"],
  openGraph: {
    title: "Mona Glamping Caravan Suites | Seferihisar İzmir",
    description: "Sakin ve huzurlu karavan suitlerinde lüks glamping tatili.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-beige-light text-forest">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
