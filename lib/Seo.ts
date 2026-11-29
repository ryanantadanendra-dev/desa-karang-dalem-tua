import type { Metadata } from "next";
import { Locale, localePath } from "@/lib/i18n";

// Pakai siteUrl yang sudah Anda punya di layout jika ada
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://karangdalemtua.org";

const SITE_NAME = "Desa Karang Dalem Tua";
const OG_IMAGE = "/desa-2.webp"; // 1200x630, di folder public
const ogLocale: Record<Locale, string> = { id: "id_ID", en: "en_US" };

// Daftar kunci halaman publik. Tambah halaman baru di SINI, lalu TypeScript akan menandai
// teks bahasa mana yang belum diisi di siteMeta.pages dan path-nya di lib/metadata.ts.
export type PageKey = "home" | "program" | "tradition" | "blog" | "tentang";

// Teks SEO untuk setiap bahasa
export const siteMeta: Record<
  Locale,
  {
    titleDefault: string;
    description: string;
    keywords: string[];
    ogTitle: string;
    ogDescription: string;
    twitterDescription: string;
    pages: Record<
      Exclude<PageKey, "home">,
      { title: string; description: string }
    >;
  }
> = {
  id: {
    titleDefault:
      "Desa Karang Dalem Tua, Bali | Wisata Desa & Program Berkelanjutan",
    description:
      "Website resmi Desa Karang Dalem Tua, Bali. Kenali program unggulan desa: pengkaderan Jalak Bali, budidaya lebah madu, biogas, kerajinan daur ulang, dan kerajinan perak.",
    keywords: [
      "Desa Karang Dalem Tua",
      "desa wisata Bali",
      "pengkaderan Jalak Bali",
      "konservasi Jalak Bali",
      "budidaya lebah madu",
      "madu Bali",
      "biogas",
      "kerajinan daur ulang",
      "kerajinan perak Bali",
      "ekowisata Bali",
      "desa berkelanjutan",
    ],
    ogTitle: "Desa Karang Dalem Tua, Bali",
    ogDescription:
      "Jelajahi program desa: pengkaderan Jalak Bali, lebah madu, biogas, kerajinan daur ulang, dan kerajinan perak.",
    twitterDescription:
      "Pengkaderan Jalak Bali, budidaya lebah madu, biogas, kerajinan daur ulang, dan kerajinan perak.",
    pages: {
      program: {
        title: "Program Desa",
        description:
          "Program unggulan Desa Karang Dalem Tua: pengkaderan Jalak Bali, budidaya lebah madu, biogas, kerajinan daur ulang, dan kerajinan perak.",
      },
      tradition: {
        title: "Tradisi",
        description:
          "Tradisi Desa Karang Dalem Tua: penjor Galungan dan tata ruang pura yang berlandaskan Tri Hita Karana.",
      },
      blog: {
        title: "Blog",
        description:
          "Artikel dan kabar terbaru dari Desa Karang Dalem Tua, Bali.",
      },
      tentang: {
        title: "Tentang Desa",
        description:
          "Kenali Desa Karang Dalem Tua, Bali: sejarah, budaya, dan masyarakat desa yang menjaga tradisi dan lingkungan.",
      },
    },
  },
  en: {
    titleDefault:
      "Karang Dalem Tua Village, Bali | Village Tourism & Sustainable Programs",
    description:
      "Official website of Karang Dalem Tua Village, Bali. Discover the village's flagship programs: Bali myna breeding, honey bee farming, biogas, recycled crafts, and silver crafts.",
    keywords: [
      "Karang Dalem Tua Village",
      "Bali village tourism",
      "Bali myna breeding",
      "Bali myna conservation",
      "honey bee farming",
      "Bali honey",
      "biogas",
      "recycled crafts",
      "Bali silver crafts",
      "Bali ecotourism",
      "sustainable village",
    ],
    ogTitle: "Karang Dalem Tua Village, Bali",
    ogDescription:
      "Explore the village programs: Bali myna breeding, honey bees, biogas, recycled crafts, and silver crafts.",
    twitterDescription:
      "Bali myna breeding, honey bee farming, biogas, recycled crafts, and silver crafts.",
    pages: {
      program: {
        title: "Village Programs",
        description:
          "Flagship programs of Karang Dalem Tua Village: Bali myna breeding, honey bee farming, biogas, recycled crafts, and silver crafts.",
      },
      tradition: {
        title: "Tradition",
        description:
          "Traditions of Karang Dalem Tua Village: the Galungan penjor and the temple spatial layout rooted in Tri Hita Karana.",
      },
      blog: {
        title: "Blog",
        description:
          "Articles and the latest news from Karang Dalem Tua Village, Bali.",
      },
      tentang: {
        title: "About the Village",
        description:
          "Get to know Karang Dalem Tua Village, Bali: its history, culture, and a community that preserves tradition and the environment.",
      },
    },
  },
};

// canonical + hreflang untuk satu halaman. path = alamat Indonesia tanpa awalan, mis. "/tradisi"
export const alternatesFor = (locale: Locale, path: string = "/") => ({
  canonical: localePath(locale, path), // setiap bahasa menunjuk dirinya sendiri
  languages: {
    "id-ID": localePath("id", path),
    "en-US": localePath("en", path),
    "x-default": localePath("id", path),
  },
});

// Metadata untuk app/layout.tsx (menggantikan `export const metadata`)
export function rootMetadata(locale: Locale): Metadata {
  const m = siteMeta[locale];
  const other: Locale = locale === "id" ? "en" : "id";

  return {
    metadataBase: new URL(siteUrl),
    title: { default: m.titleDefault, template: `%s | ${SITE_NAME}` },
    description: m.description,
    applicationName: SITE_NAME,
    keywords: m.keywords,
    authors: [{ name: "Pemerintah Desa Karang Dalem Tua" }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    // CATATAN: alternates (canonical + hreflang) dan openGraph.url sengaja TIDAK diisi di layout.
    // Kalau diisi di sini, semua halaman yang belum punya generateMetadata sendiri akan
    // mewarisi canonical "/" (menunjuk ke beranda). Setiap halaman mengisinya lewat pageMetadata().
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[other]],
      siteName: SITE_NAME,
      title: m.ogTitle,
      description: m.ogDescription,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: m.ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: m.ogTitle,
      description: m.twitterDescription,
      images: [OG_IMAGE],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon-16x16.png",
      apple: "/apple-touch-icon.png",
    },
    category: "community",
  };
}

// Metadata untuk halaman biasa (tradisi, program, blog, ...)
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
}: {
  locale: Locale;
  path: string; // alamat Indonesia tanpa awalan, mis. "/program"
  title: string;
  description: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      url: localePath(locale, path),
      siteName: SITE_NAME,
      title,
      description,
      images: image ? [{ url: image, alt: title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}
