import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider ";
import { getLocale } from "@/lib/i18n-server";
import { rootMetadata } from "@/lib/Seo";

export async function generateMetadata() {
  return rootMetadata(await getLocale());
}

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} overflow-x-hidden h-full antialiased scroll-smooth`}
    >
      <body className="">
        <LanguageProvider initialLocale={locale}>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
