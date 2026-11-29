import type { Metadata } from "next";
import { getLocale } from "@/lib/i18n-server";
import { PageKey, pageMetadata, siteMeta } from "@/lib/Seo";

// Path dan gambar OG tiap halaman (path = alamat Indonesia tanpa awalan).
// Kunci halaman (PageKey) dan teks judul/deskripsinya ada di lib/seo.ts.

const pages: Record<PageKey, { path: string; image: string }> = {
  home: { path: "/", image: "/desa-2.webp" },
  program: { path: "/program", image: "/jalak_bali-1.webp" },
  tradition: { path: "/tradisi", image: "/penjor.webp" },
  blog: { path: "/blog", image: "/desa-2.webp" },
  tentang: { path: "/tentang", image: "/desa-1.webp" },
};

/**
 * Membuat fungsi generateMetadata untuk satu halaman.
 *
 *   // app/program/page.tsx
 *   export const generateMetadata = createGenerateMetadata("program");
 *
 * Hasilnya mengikuti bahasa yang aktif (id/en) dan sudah memuat canonical, hreflang,
 * Open Graph, dan Twitter.
 */
export function createGenerateMetadata(key: PageKey) {
  return async function generateMetadata(): Promise<Metadata> {
    const locale = await getLocale();
    const m = siteMeta[locale];
    const { path, image } = pages[key];

    // Beranda: judul tab utuh (tanpa akhiran template "| Desa Karang Dalem Tua")
    if (key === "home") {
      return {
        ...pageMetadata({
          locale,
          path,
          title: m.ogTitle,
          description: m.description,
          image,
        }),
        title: { absolute: m.titleDefault },
      };
    }

    const { title, description } = m.pages[key];
    return pageMetadata({ locale, path, title, description, image });
  };
}
