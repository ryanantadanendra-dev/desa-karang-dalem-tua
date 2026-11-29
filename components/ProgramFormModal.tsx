"use client";

import { useState } from "react";
import { usePrograms } from "@/hooks/program";
import { FormErrors } from "@/types/validation";
import { Program } from "@/types/program";

type Props = {
  program: Program | null; // null = tambah baru, ada isi = edit
  onClose: () => void;
  onSuccess?: (message: string) => void;
};

const input =
  "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#4C5BD4] focus:ring-2 focus:ring-[#4C5BD4]/20";

export default function ProgramFormModal({
  program,
  onClose,
  onSuccess,
}: Props) {
  const { createProgram, updateProgram } = usePrograms();

  const [form, setForm] = useState({
    title_id: program?.title_id ?? "",
    title_en: program?.title_en ?? "",
    content_id: program?.content_id ?? "",
    content_en: program?.content_en ?? "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const set =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const ok = program
      ? await updateProgram({
          id: program.id,
          ...form,
          setErrors,
          setIsLoading,
        })
      : await createProgram({ ...form, setErrors, setIsLoading });

    if (ok) {
      onSuccess?.(
        program
          ? "Program berhasil diperbarui."
          : "Program berhasil ditambahkan.",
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
          {program ? "Edit program" : "Tambah program"}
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
            Deskripsi
            <textarea
              className={input}
              rows={5}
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
            content
            <textarea
              className={input}
              rows={5}
              value={form.content_en}
              onChange={set("content_en")}
            />
            {err("content_en")}
          </label>
        </fieldset>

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
