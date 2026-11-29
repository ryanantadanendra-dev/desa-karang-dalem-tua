import BlogDetails from "@/components/BlogDetails";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import axios from "@/lib/axios";
import { isAxiosError } from "axios";
import { getLocale } from "@/lib/i18n-server";
import { Blog } from "@/types/blog";
import { useLanguage } from "@/components/LanguageProvider ";
import { Locale, localePath, localized } from "@/lib/i18n";
import { alternatesFor } from "@/lib/Seo";

type Props = {
  params: Promise<{ slug: string }>; // Next.js 15+. Di Next.js 14: { slug: string } tanpa Promise/await
};

// Tanpa garis miring di akhir, supaya tidak jadi "https://api.domain.com//storage/..."
const BACKEND = (process.env.NEXT_PUBLIC_BACKEND_URL ?? "").replace(/\/+$/, "");
const FALLBACK_IMAGE = "/desa-1.webp"; // relatif ke metadataBase (lihat catatan di bawah)

type BlogResult = {
  blog: Blog | null;
  isMissing: boolean; // true hanya jika API menjawab 404 (slug memang tidak ada)
};

async function getBlog(slug: string): Promise<BlogResult> {
  try {
    const res = await fetch(
      `${BACKEND}/api/blogs/${encodeURIComponent(slug)}`,
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 60 },
      },
    );

    if (res.status === 404) return { blog: null, isMissing: true };
    if (!res.ok) return { blog: null, isMissing: false };

    const json = await res.json();
    return { blog: (json.data as Blog) ?? null, isMissing: false };
  } catch {
    return { blog: null, isMissing: false };
  }
}

function resolveImage(blog: Blog): string {
  // 1) API sudah mengirim URL lengkap di image_url (dibuat dari APP_URL Laravel)
  if (blog.image_url) return blog.image_url;

  // 2) Cadangan: bangun sendiri dari path di storage
  if (blog.image) {
    if (/^https?:\/\//i.test(blog.image)) return blog.image;
    return `${BACKEND}/storage/${blog.image.replace(/^\/+/, "")}`;
  }

  // 3) Tidak ada gambar
  return FALLBACK_IMAGE;
}

// Buang tag HTML, rapikan spasi, potong menjadi maksimal ±160 karakter
function excerpt(text: string, max = 160): string {
  const clean = text
    ?.replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return clean?.length > max ? `${clean.slice(0, max - 1).trimEnd()}…` : clean;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [{ blog }, locale] = await Promise.all([getBlog(slug), getLocale()]);

  // Slug tidak ada / data tidak bisa diambil: jangan diindeks mesin pencari
  if (!blog) {
    return {
      title: locale === "en" ? "Blog not found" : "Blog tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }

  const path = `/blog/${blog.slug}`;

  // Terjemahan Inggris belum lengkap: halaman /en hanya menampilkan teks Indonesia (duplikat),
  // jadi canonical diarahkan ke versi Indonesia dan hreflang Inggris tidak dipasang.
  const hasEnglish = Boolean(blog.title_en?.trim() && blog.content_en?.trim());

  // Bahasa untuk metadata: Inggris hanya jika terjemahannya lengkap.
  // Dengan begitu judul/deskripsi selalu sejalan dengan canonical-nya.
  const metaLocale = locale === "en" && hasEnglish ? "en" : "id";

  const title = localized(metaLocale, blog.title_id, blog.title_en);
  const subtitle = localized(metaLocale, blog.subtitle_id, blog.subtitle_en);
  const content = localized(metaLocale, blog.content_id, blog.content_en);
  const description = excerpt(subtitle || content);

  const image = resolveImage(blog);

  const alternates: Metadata["alternates"] = hasEnglish
    ? alternatesFor(locale, path)
    : {
        canonical: localePath("id", path),
        languages: { "id-ID": localePath("id", path) },
      };
  const url = hasEnglish ? localePath(locale, path) : localePath("id", path);

  return {
    title,
    description,
    alternates,
    openGraph: {
      type: "article",
      locale: metaLocale === "en" ? "en_US" : "id_ID",
      siteName: "Desa Karang Dalem Tua",
      title,
      description,
      url,
      publishedTime: blog.created_at,
      modifiedTime: blog.updated_at,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

type BlogPageProp = {
  params: Promise<{ slug: string }>;
};

const BlogPage = async ({ params }: BlogPageProp) => {
  const { slug } = await params;

  return (
    <main className="w-dvw min-h-screen py-12 overflow-x-hidden">
      <h1>Blog Page</h1>
      <BlogDetails slug={slug} />
    </main>
  );
};

export default BlogPage;
