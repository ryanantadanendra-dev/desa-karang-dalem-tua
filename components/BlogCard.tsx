"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider ";
import { Locale, localized } from "@/lib/i18n";
import { Blog } from "@/types/blog";

const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "en" ? "en-US" : "id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));

export default function BlogCard({ blog }: { blog: Blog }) {
  const { locale, t } = useLanguage();
  const title = localized(locale, blog.title_id, blog.title_en);
  const subtitle = localized(locale, blog.subtitle_id, blog.subtitle_en);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-300/40">
      <Link href={`/blog/${blog.slug}`} className="flex h-full flex-col">
        {/* Gambar: rasio tetap 16:9 di semua ukuran layar */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
          {blog.image_url ? (
            <Image
              src={blog.image_url}
              alt={title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">
              {t.blog.noImage}
            </div>
          )}
        </div>

        {/* Konten */}
        <div className="flex flex-1 flex-col p-5">
          <time
            dateTime={blog.created_at}
            className="text-xs font-medium text-[#4C5BD4]"
          >
            {formatDate(blog.created_at, locale)}
          </time>

          <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-[#1B2433] transition group-hover:text-[#4C5BD4]">
            {title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {subtitle}
          </p>

          {/* mt-auto: "Baca selengkapnya" selalu menempel di bawah, tinggi kartu tetap sama */}
          <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-[#4C5BD4]">
            {t.common.readMore}
            <span aria-hidden className="transition group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}

// Tampilan saat data masih dimuat
export function BlogCardSkeleton() {
  return (
    <div className="w-full animate-pulse overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/70">
      <div className="aspect-video w-full bg-slate-100" />
      <div className="space-y-3 p-5">
        <div className="h-3 w-24 rounded bg-slate-100" />
        <div className="h-5 w-4/5 rounded bg-slate-100" />
        <div className="h-4 w-full rounded bg-slate-100" />
        <div className="h-4 w-2/3 rounded bg-slate-100" />
      </div>
    </div>
  );
}
