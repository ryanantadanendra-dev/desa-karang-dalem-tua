import { headers } from "next/headers";
import { defaultLocale, dictionaries, isLocale, Locale } from "@/lib/i18n";

// Khusus server component / layout / generateMetadata.
// Bahasa ditentukan middleware dari URL dan dikirim lewat header x-locale.
export async function getLocale(): Promise<Locale> {
  const h = await headers(); // await aman di Next.js 14 maupun 15+
  const value = h.get("x-locale");
  return isLocale(value) ? value : defaultLocale;
}

export async function getDictionary() {
  const locale = await getLocale();
  return { locale, t: dictionaries[locale] };
}
