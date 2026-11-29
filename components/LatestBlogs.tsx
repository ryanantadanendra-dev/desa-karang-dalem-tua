"use client";

import Link from "next/link";
import BlogCard, { BlogCardSkeleton } from "@/components/BlogCard";
import { useLanguage } from "./LanguageProvider ";
import { useBlog } from "@/hooks/blog";
import { localePath } from "@/lib/i18n";

const TOTAL = 4; // jumlah blog terbaru yang ditampilkan

export default function LatestBlogs() {
  // API mengurutkan dari yang terbaru (latest()), jadi perPage: 3 = 3 blog terbaru
  const { blogs, error, isLoading } = useBlog({ page: 1, perPage: TOTAL });
  const { t, locale } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#4C5BD4]">Blog</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#1B2433] sm:text-3xl">
            {t.home.latestBlogs}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-500 sm:text-base">
            {t.home.latestBlogsDesc}
          </p>
        </div>

        <Link
          href={localePath(locale, "/blog")}
          className="inline-flex items-center gap-1 text-sm font-medium text-[#4C5BD4] hover:underline"
        >
          {t.common.viewAllBlogs} <span aria-hidden>→</span>
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading &&
          Array.from({ length: TOTAL }).map((_, i) => (
            <BlogCardSkeleton key={i} />
          ))}

        {!isLoading &&
          blogs?.data.map((blog) => <BlogCard blog={blog} key={blog.id} />)}
      </div>

      {error && !isLoading && (
        <p className="mt-8 rounded-xl bg-white p-6 text-center text-sm text-rose-600 ring-1 ring-slate-200/70">
          {t.home.loadError}
        </p>
      )}

      {!error && !isLoading && blogs?.data.length === 0 && (
        <p className="mt-8 rounded-xl bg-white p-6 text-center text-sm text-slate-500 ring-1 ring-slate-200/70">
          {t.home.noBlogs}
        </p>
      )}
    </section>
  );
}
