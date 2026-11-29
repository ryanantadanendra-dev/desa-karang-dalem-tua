import type { MetadataRoute } from "next";
import { localePath } from "@/lib/i18n";
import { siteUrl } from "@/lib/Seo";
import { Blog } from "@/types/blog";
import { Paginated } from "@/types/pagination";

const BACKEND = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "").replace(/\/+$/, "");
const staticPaths = ["/", "/tradisi", "/program", "/blog"];

async function getBlogs(): Promise<Blog[]> {
  try {
    const res = await fetch(`${BACKEND}/api/blogs?per_page=50`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    return ((await res.json()) as Paginated<Blog>).data;
  } catch {
    return [];
  }
}

// Satu halaman = dua entri (id dan en), masing-masing memuat tautan ke versi lainnya
function entries(
  path: string,
  lastModified?: Date,
  withEnglish = true,
): MetadataRoute.Sitemap {
  const idUrl = `${siteUrl}${localePath("id", path)}`;
  const enUrl = `${siteUrl}${localePath("en", path)}`;
  const languages = withEnglish
    ? { "id-ID": idUrl, "en-US": enUrl }
    : { "id-ID": idUrl };

  return [
    { url: idUrl, lastModified, alternates: { languages } },
    ...(withEnglish
      ? [{ url: enUrl, lastModified, alternates: { languages } }]
      : []),
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getBlogs();

  return [
    ...staticPaths.flatMap((p) => entries(p)),
    ...blogs.flatMap((b) =>
      // Versi Inggris hanya didaftarkan jika terjemahannya sudah diisi
      entries(
        `/blog/${b.slug}`,
        new Date(b.updated_at),
        Boolean(b.title_en?.trim() && b.content_en?.trim()),
      ),
    ),
  ];
}
