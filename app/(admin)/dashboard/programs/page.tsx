"use client";

import { useEffect, useState } from "react";
import Pagination from "@/components/Pagination";
import SuccessModal from "@/components/SuccessModal";
import ProgramFormModal from "@/components/ProgramFormModal";
import { usePrograms } from "@/hooks/program";
import { Program } from "@/types/program";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default function ProgramDashboard() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [keyword, setKeyword] = useState(""); // search yang sudah di-debounce
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);
  const [toDelete, setToDelete] = useState<Program | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { programs, error, isLoading } = usePrograms({
    page,
    perPage: 10,
    search: keyword,
  });

  // Tunggu 400 ms setelah berhenti mengetik, lalu kembali ke halaman 1
  useEffect(() => {
    const t = setTimeout(() => {
      setKeyword(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [search]);

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (item: Program) => {
    setEditing(item);
    setShowForm(true);
  };

  const closeDelete = () => {
    if (isDeleting) return;
    setToDelete(null);
    setDeleteError(null);
  };

  return (
    <main className="min-h-screen bg-[#EEF1F6] px-4 py-8 text-[#1B2433] sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Program
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {programs
                ? `${programs.total} data`
                : "Kelola data program Anda."}
            </p>
          </div>
          <button
            onClick={openCreate}
            className="rounded-lg bg-[#4C5BD4] px-4 py-2 text-sm font-medium text-white hover:bg-[#3F4DBF]"
          >
            Tambah program
          </button>
        </header>

        <section className="rounded-xl bg-white ring-1 ring-slate-200/70">
          <div className="p-4 sm:p-5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari judul atau deskripsi..."
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#4C5BD4] focus:ring-2 focus:ring-[#4C5BD4]/20 sm:max-w-xs"
            />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-y border-slate-100 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Program</th>
                  <th className="px-3 py-2.5 font-medium">Dibuat</th>
                  <th className="px-5 py-2.5 text-right font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {isLoading && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-10 text-center text-slate-400"
                    >
                      Memuat data...
                    </td>
                  </tr>
                )}

                {error && !isLoading && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-10 text-center text-rose-600"
                    >
                      Gagal memuat data. Periksa koneksi ke server.
                    </td>
                  </tr>
                )}

                {programs && programs.data.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-5 py-10 text-center text-slate-400"
                    >
                      {keyword
                        ? "Tidak ada program yang cocok dengan pencarian."
                        : "Belum ada data program."}
                    </td>
                  </tr>
                )}

                {programs?.data.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60">
                    <td className="max-w-md px-5 py-3">
                      <p className="flex flex-wrap items-center gap-2 font-medium">
                        {item.title_id}
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            item.title_en && item.content_en
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {item.title_en && item.content_en
                            ? "ID · EN"
                            : "ID saja"}
                        </span>
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                        {item.content_id}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-slate-500">
                      {dateFormat.format(new Date(item.created_at))}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right">
                      <button
                        onClick={() => openEdit(item)}
                        className="rounded-lg px-3 py-1.5 text-[#4C5BD4] hover:bg-slate-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setToDelete(item)}
                        className="rounded-lg px-3 py-1.5 text-rose-600 hover:bg-rose-50"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {programs && (
            <Pagination
              currentPage={programs.current_page}
              lastPage={programs.last_page}
              total={programs.total}
              from={programs.from}
              to={programs.to}
              onPageChange={setPage}
            />
          )}
        </section>
      </div>

      {showForm && (
        <ProgramFormModal
          program={editing}
          onClose={() => setShowForm(false)}
          onSuccess={setSuccessMessage}
        />
      )}

      <SuccessModal
        open={!!successMessage}
        message={successMessage}
        onClose={() => setSuccessMessage(null)}
      />
    </main>
  );
}
