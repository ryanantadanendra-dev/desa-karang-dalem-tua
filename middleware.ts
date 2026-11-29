// middleware.ts (di root project, sejajar dengan folder app/).
// Next.js 16: ganti nama file menjadi proxy.ts dan nama fungsi menjadi "proxy".
//
// Aturan URL:
//   /tradisi     -> Bahasa Indonesia (tanpa awalan)
//   /en/tradisi  -> Bahasa Inggris (halaman yang sama, diberi header x-locale: en)
import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");

  // .set() menimpa header x-locale kiriman pengunjung, jadi tidak bisa dipalsukan
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", isEnglish ? "en" : "id");

  if (isEnglish) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/"; // "/en/tradisi" -> "/tradisi", "/en" -> "/"
    return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  // Lewati API, file internal Next.js, dan file statis (yang punya titik: .webp, .ico, dll.)
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
