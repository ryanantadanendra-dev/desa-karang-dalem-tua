export type Blog = {
  id: number;
  title_id: string; // Bahasa Indonesia
  title_en: string | null; // Bahasa Inggris (boleh kosong)
  subtitle_id: string;
  subtitle_en: string | null;
  content_id: string;
  content_en: string | null;
  image: string;
  image_url: string | null;
  slug: string;
  created_at: string;
  updated_at: string;
};

export type BlogForm = {
  title_id: string;
  title_en: string;
  subtitle_id: string;
  subtitle_en: string;
  content_id: string;
  content_en: string;
  image?: File | null; // wajib saat tambah, opsional saat edit
};
