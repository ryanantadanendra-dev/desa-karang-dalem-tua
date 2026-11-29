"use client";

import { useEffect, useRef, useState } from "react";
import { Locale, locales } from "@/lib/i18n";
import { useLanguage } from "./LanguageProvider ";

const labels: Record<Locale, { code: string; name: string }> = {
  id: { code: "ID", name: "Bahasa Indonesia" },
  en: { code: "EN", name: "English" },
};

const DURATION = 150; // ms, samakan dengan duration-150 di kelas Tailwind

// Tombol ganti bahasa: klik untuk membuka pilihan Bahasa Indonesia / English.
// Sesuaikan warna dengan tema Anda.
export default function LanguageBtn({
  className = "",
}: {
  className?: string;
}) {
  const { locale, setLocale } = useLanguage();
  const [open, setOpen] = useState(false);

  // mounted = menu ada di DOM (termasuk saat animasi keluar), visible = tampilan akhir
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Animasi masuk dan keluar menu
  useEffect(() => {
    if (open) {
      setMounted(true);
      // Dua frame supaya kondisi awal (transparan) sempat tergambar sebelum animasi dimulai
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(outer);
        cancelAnimationFrame(inner);
      };
    }

    setVisible(false);
    const timer = setTimeout(() => setMounted(false), DURATION);
    return () => clearTimeout(timer);
  }, [open]);

  // Tutup saat klik di luar menu atau menekan Escape
  useEffect(() => {
    if (!open) return;

    const onClickOutside = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Saat menu terbuka, fokus ke bahasa yang sedang aktif
  useEffect(() => {
    if (open && mounted) itemRefs.current[locales.indexOf(locale)]?.focus();
  }, [open, mounted, locale]);

  const choose = (l: Locale) => {
    if (l !== locale) setLocale(l);
    setOpen(false);
    buttonRef.current?.focus();
  };

  // Panah atas/bawah memindahkan fokus antar pilihan
  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();

    const items = itemRefs.current.filter(Boolean) as HTMLButtonElement[];
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    const next =
      e.key === "ArrowDown"
        ? (current + 1) % items.length
        : (current - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={`relative inline-block text-left ${className}`}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Language"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className=" inline-flex items-center gap-1.5 rounded-md px-4 py-3 text-xs font-medium transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4C5BD4]/40 text-background hover:text-primary"
      >
        {/* ikon globe */}
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
        </svg>
        {labels[locale].code}
        {/* panah, berputar saat menu terbuka */}
        <svg
          viewBox="0 0 24 24"
          className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {mounted && (
        <div
          role="menu"
          aria-label="Language"
          onKeyDown={onMenuKeyDown}
          className={`absolute right-0 z-50 mt-2 w-44 origin-top-right rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-200 transition duration-150 ease-out motion-reduce:transition-none ${
            visible
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-1 scale-95 opacity-0"
          }`}
        >
          {locales.map((l, i) => {
            const active = l === locale;

            return (
              <button
                key={l}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => choose(l)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition focus:outline-none ${
                  active
                    ? "bg-slate-100 font-medium text-[#1B2433]"
                    : "text-slate-600 hover:bg-slate-50 focus:bg-slate-50"
                }`}
              >
                <span>{labels[l].name}</span>
                {active && (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 text-[#4C5BD4]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
