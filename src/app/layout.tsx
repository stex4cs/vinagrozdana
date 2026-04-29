import type { Metadata } from "next";
import { Cormorant_Garamond, Marcellus, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const marcellus = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vinagrozdana.rs"),
  title: {
    default: "Vina Grozdana — Vino kao poezija",
    template: "%s · Vina Grozdana",
  },
  description:
    "Vina Grozdana — porodična vinarija sa Fruške Gore. Tri vina nadahnuta proznim svetom Tamare Stojimirov: Osveta, Nije kraj i Grozdana.",
  applicationName: "Vina Grozdana",
  authors: [{ name: "Tamara Stojimirov" }],
  creator: "Vina Grozdana",
  keywords: [
    "Vina Grozdana",
    "vinarija Fruška Gora",
    "Tamara Stojimirov",
    "Osveta vino",
    "Nije kraj vino",
    "Grozdana vino",
    "srpsko vino",
  ],
  openGraph: {
    type: "website",
    locale: "sr_RS",
    siteName: "Vina Grozdana",
    title: "Vina Grozdana — Vino kao poezija",
    description:
      "Tri vina sa Fruške Gore nadahnuta romanima Tamare Stojimirov: Osveta, Nije kraj i Grozdana.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sr-Latn"
      className={`${cormorant.variable} ${marcellus.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-parchment-grain">
        {children}
      </body>
    </html>
  );
}
