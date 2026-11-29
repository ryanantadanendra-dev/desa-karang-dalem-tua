export type Program = {
  id: number;
  title_id: string;
  title_en: string;
  content_id: string;
  content_en: string;
  created_at: string;
  updated_at: string;
};

export type ProgramForm = {
  title_id: string;
  title_en: string;
  content_id: string;
  content_en: string;
};
