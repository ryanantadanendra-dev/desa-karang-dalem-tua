"use client";

import { useState } from "react";
import { useBlog } from "@/hooks/blog";
import { FormErrors } from "@/types/validation";
import { Blog } from "@/types/blog";

type Props = {
  blog: Blog | null; // null = tambah baru, ada isi = edit
  onClose: () => void;
  onSuccess?: (message: string) => void;
};

const input =
  "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#4C5BD4] focus:ring-2 focus:ring-[#4C5BD4]/20";

export default function BlogFormModal({ blog, onClose, onSuccess }: Props) {
  const { createBlog, updateBlog } = useBlog();

  const [form, setForm] = useState({
    title_id: blog?.title_id ?? "",
    title_en: blog?.title_en ?? "",
    subtitle_id: blog?.subtitle_id ?? "",
    subtitle_en: blog?.subtitle_en ?? "",
    content_id: blog?.content_id ?? "",
    content_en: blog?.content_en ?? "",
  });
  const [image, setImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const ok = blog
      ? await updateBlog({
          id: blog.id,
          ...form,
          image,
          setErrors,
          setIsLoading,
        })
      : await createBlog({ ...form, image, setErrors, setIsLoading });

    if (ok) {
      onSuccess?.(
        blog ? "Blog berhasil diperbarui." : "Blog berhasil ditambahkan.",
      );
      onClose();
    }
  };

  const err = (field: string) =>
    errors[field]?.[0] ? (
      <p className="mt-1 text-xs text-rose-600">{errors[field][0]}</p>
    ) : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
      <form
        onSubmit={onSubmit}
        className="max-h-[90vh] w-full max-w-lg space-y-5 overflow-y-auto rounded-xl bg-white p-6"
      >
        <h2 className="text-lg font-semibold">
          {blog ? "Edit blog" : "Tambah blog"}
        </h2>

        <fieldset className="space-y-4 rounded-lg border border-slate-200 p-4">
          <legend className="px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Bahasa Indonesia
          </legend>
          <label className="block text-sm font-medium">
            Judul
            <input
              className={input}
              value={form.title_id}
              onChange={set("title_id")}
            />
            {err("title_id")}
          </label>
          <label className="block text-sm font-medium">
            Subjudul
            <input
              className={input}
              value={form.subtitle_id}
              onChange={set("subtitle_id")}
            />
            {err("subtitle_id")}
          </label>
          <label className="block text-sm font-medium">
            Isi
            <textarea
              className={input}
              rows={6}
              value={form.content_id}
              onChange={set("content_id")}
            />
            {err("content_id")}
          </label>
        </fieldset>

        <fieldset className="space-y-4 rounded-lg border border-slate-200 p-4">
          <legend className="px-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            English{" "}
            <span className="font-normal normal-case text-slate-400">
              (optional)
            </span>
          </legend>
          <label className="block text-sm font-medium">
            Title
            <input
              className={input}
              value={form.title_en}
              onChange={set("title_en")}
            />
            {err("title_en")}
          </label>
          <label className="block text-sm font-medium">
            Subtitle
            <input
              className={input}
              value={form.subtitle_en}
              onChange={set("subtitle_en")}
            />
            {err("subtitle_en")}
          </label>
          <label className="block text-sm font-medium">
            Content
            <textarea
              className={input}
              rows={6}
              value={form.content_en}
              onChange={set("content_en")}
            />
            {err("content_en")}
          </label>
        </fieldset>

        <div className="text-sm font-medium">
          Gambar{" "}
          {blog && (
            <span className="font-normal text-slate-400">
              (kosongkan jika tidak diganti)
            </span>
          )}
          {blog?.image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={blog.image_url}
              alt=""
              className="mt-2 h-20 w-32 rounded-lg object-cover"
            />
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="mt-2 block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-sm"
            onChange={(e) => setImage(e.target.files?.[0] ?? null)}
          />
          {err("image")}
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-4 py-2 text-sm text-slate-600 hover:bg-slate-100"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="rounded-lg bg-[#4C5BD4] px-4 py-2 text-sm font-medium text-white hover:bg-[#3F4DBF] disabled:opacity-60"
          >
            {isLoading ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}
