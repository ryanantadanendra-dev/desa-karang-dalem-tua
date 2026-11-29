import Image from "next/image";
import Image1 from "../public/jalak-bali.webp";
import Link from "next/link";
import ScrollBtn from "@/components/ScrollBtn";
import Divider from "@/components/Divider";
import type { Metadata, Viewport } from "next";
import LatestBlogs from "@/components/LatestBlogs";
import { getDictionary } from "@/lib/i18n-server";
import { CSSProperties } from "react";
import { pageMetadata, siteMeta } from "@/lib/Seo";
import { localePath } from "@/lib/i18n";
import { createGenerateMetadata } from "@/lib/metadata";

const siteUrl = "https://www.karangdalemtua.org";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2f6b3a",
};

export const generateMetadata = createGenerateMetadata("home");

// export const metadata: Metadata = {
//   metadataBase: new URL(siteUrl),

//   title: {
//     default:
//       "Desa Karang Dalem Tua, Bali | Wisata Desa & Program Berkelanjutan",
//     template: "%s | Desa Karang Dalem Tua",
//   },

//   description:
//     "Website resmi Desa Karang Dalem Tua, Bali. Kenali program unggulan desa: pengkaderan Jalak Bali, budidaya lebah madu, biogas, kerajinan daur ulang, dan kerajinan perak.",

//   applicationName: "Desa Karang Dalem Tua",

//   keywords: [
//     "Desa Karang Dalem Tua",
//     "desa wisata Bali",
//     "pengkaderan Jalak Bali",
//     "konservasi Jalak Bali",
//     "budidaya lebah madu",
//     "madu Bali",
//     "biogas",
//     "kerajinan daur ulang",
//     "kerajinan perak Bali",
//     "ekowisata Bali",
//     "desa berkelanjutan",
//   ],

//   authors: [{ name: "Pemerintah Desa Karang Dalem Tua" }],
//   creator: "Desa Karang Dalem Tua",
//   publisher: "Desa Karang Dalem Tua",

//   alternates: {
//     canonical: "/",
//     languages: {
//       "id-ID": "/",
//       // "en-US": "/en",
//     },
//   },

//   openGraph: {
//     type: "website",
//     locale: "id_ID",
//     url: siteUrl,
//     siteName: "Desa Karang Dalem Tua",
//     title: "Desa Karang Dalem Tua, Bali",
//     description:
//       "Jelajahi program desa: pengkaderan Jalak Bali, lebah madu, biogas, kerajinan daur ulang, dan kerajinan perak.",
//     images: [
//       {
//         url: "/desa-2.webp", // 1200x630, taruh di folder public
//         width: 1200,
//         height: 630,
//         alt: "Desa Karang Dalem Tua, Bali",
//       },
//     ],
//   },

//   twitter: {
//     card: "summary_large_image",
//     title: "Desa Karang Dalem Tua, Bali",
//     description:
//       "Pengkaderan Jalak Bali, budidaya lebah madu, biogas, kerajinan daur ulang, dan kerajinan perak.",
//     images: ["/desa-2.webp"],
//   },

//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },

//   icons: {
//     icon: "/favicon.ico",
//     shortcut: "/favicon-16x16.png",
//     apple: "/apple-touch-icon.png",
//   },

//   category: "community",
// };

const views = [
  "/sawah-1.webp",
  "/sawah-2.webp",
  "/sawah-3.webp",
  "/petani-1.webp",
  "/patung-1.webp",
  "/jalan-1.webp",
  "/sawah-4.webp",
  "/sawah-5.webp",
  "/patung-2.webp",
];

const GAP = "var(--g)";
const LEFT_WIDTH = `calc((100% - ${GAP}) * 0.581)`;
const RIGHT_WIDTH = `calc((100% - ${GAP}) * 0.419)`;
const LEFT_TOP_HEIGHT = `calc((100% - ${GAP}) * 0.677)`;
const LEFT_BOTTOM_HEIGHT = `calc((100% - ${GAP}) * 0.323)`;
const RIGHT_TOP_HEIGHT = `calc((100% - ${GAP}) * 0.495)`;
const RIGHT_BOTTOM_HEIGHT = `calc((100% - ${GAP}) * 0.505)`;

// captionSide = the OUTER bottom corner of the tile. The centre circle covers the inner corners,
// so captions are never placed there.
const PROJECT_TILES: {
  style: CSSProperties;
  fallback: string;
  captionSide: "left" | "right";
}[] = [
  {
    style: { left: 0, top: 0, width: LEFT_WIDTH, height: LEFT_TOP_HEIGHT },
    fallback: "bg-background",
    captionSide: "left",
  },
  {
    style: { right: 0, top: 0, width: RIGHT_WIDTH, height: RIGHT_TOP_HEIGHT },
    fallback: "bg-background",
    captionSide: "right",
  },
  {
    style: {
      right: 0,
      bottom: 0,
      width: RIGHT_WIDTH,
      height: RIGHT_BOTTOM_HEIGHT,
    },
    fallback: "bg-background",
    captionSide: "right",
  },
  {
    style: {
      left: 0,
      bottom: 0,
      width: LEFT_WIDTH,
      height: LEFT_BOTTOM_HEIGHT,
    },
    fallback: "bg-background",
    captionSide: "left",
  },
];

const CIRCLE_STYLE: CSSProperties = {
  left: `calc(${LEFT_WIDTH} + ${GAP} / 2)`,
  top: `calc(${RIGHT_TOP_HEIGHT} + ${GAP} / 2)`,
};

export default async function Home() {
  const { t, locale } = await getDictionary();

  const projects = [
    {
      title: `${t.programs.jalak}`,
      image: "/jalak_bali-2.webp",
      href: localePath(locale, "/program#jalak-bali"),
    },
    {
      title: `${t.programs.perak}`,
      image: "/perak-1.webp",
      href: localePath(locale, "/program#perak"),
    },
    {
      title: `${t.programs.biogas}`,
      image: "/biogas-1.webp",
      href: localePath(locale, "/program#biogas"),
    },
    {
      title: `${t.programs.lebah}`,
      image: "/lebah-1.webp",
      href: localePath(locale, "/program#lebah-madu"),
    },
    {
      title: `${t.programs.daur}`,
      image: "/daur-1.webp",
      href: localePath(locale, "/program#daur-ulang]"),
    },
  ];

  return (
    <main className="min-w-screen min-h-screen">
      <section
        id="hero"
        className="bg-background relative text-background lg:h-[80dvh] md:px-12 px-5 py-20 grid place-items-center grid-cols-3 2xl:itemssta 2xl:items-start md:items-center gap-12 md:gap-5 xl:gap-20"
        style={{
          backgroundImage: "url(/desa-2.webp)",
          backgroundPosition: "center",
        }}
      >
        <div className="overlay bg-black/70 absolute inset-0 z-0"></div>
        <div className="col-span-3 md:col-span-2 md:pe-2 lg:pe-0 2xl:pt-32 z-10">
          <h1
            dangerouslySetInnerHTML={{ __html: `${t.home.hero.desa}` }}
            className="text-heading1 font-extrabold text-center md:text-start"
          />
          <p className="text-body font-light text-center md:text-start md:pe-24 lg:pe-12 2xl:pe-72">
            {t.home.hero.subheading}
          </p>
          <ScrollBtn
            href="/#tentang"
            className=" mt-8 mx-auto md:mx-0 bg-accent text-primary w-28 h-12 md:w-44 md:h-16 rounded-tl-[28px] rounded-tr-0 rounded-br-[28px] rounded-bl-0 flex items-center justify-center gap-1"
          >
            <p className="text-body">{t.common.jelajahi}</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="md:w-4 w-3"
            >
              <path
                fill="#2a3324"
                d="M598.6 342.6C611.1 330.1 611.1 309.8 598.6 297.3L470.6 169.3C458.1 156.8 437.8 156.8 425.3 169.3C412.8 181.8 412.8 202.1 425.3 214.6L498.7 288L64 288C46.3 288 32 302.3 32 320C32 337.7 46.3 352 64 352L498.7 352L425.3 425.4C412.8 437.9 412.8 458.2 425.3 470.7C437.8 483.2 458.1 483.2 470.6 470.7L598.6 342.7z"
              />
            </svg>
          </ScrollBtn>
        </div>
      </section>
      <section
        id="tentang"
        className="text-black w-screen md:min-h-100 lg:h-full min-h-160 lg:px-20 2xl:px-32 md:px-12 px-12 py-12 md:py-12 lg:py-12 lg:pb-12 bg-background grid grid-cols-2 items-center gap-24 md:gap-5"
      >
        <div className="col-span-2 md:col-span-1 h-full flex items-center md:items-start lg:pb-12 2xl:pb-0">
          <figure className="relative 2xl:w-155.5 2xl:h-155.5 lg:w-100 lg:h-100 md:w-80 md:h-80 w-56 h-56">
            <Image
              src="/desa-2.webp"
              alt="About Section Image"
              sizes="(max-width: 759px) 224px, (max-width: 1024px) 320px, (max-width: 1279px) 400px, 777.5px"
              width={1000}
              height={1000}
              className="object-cover aspect-square w-full h-full object-top  rounded-tl-0 rounded-tr-[80px] rounded-br-0 rounded-bl-[80px]"
            />
            <figure className="absolute 2xl:w-89.25 2xl:h-89.25 lg:w-56 lg:h-56 md:w-44 md:h-44 w-36 h-36 lg:-bottom-20 lg:-right-20 md:-right-8 -right-16 -bottom-16">
              <Image
                src="/desa-1.webp"
                alt="About Section Image"
                sizes="(max-width: 759px) 144px, (max-width: 1024px) 176px, (max-width: 1279px) 224px, 357px"
                width={1000}
                height={1000}
                className="object-cover aspect-square object-top w-full h-full rounded-tl-0 lg:rounded-tr-[80px] rounded-tr-[50px] rounded-br-0 lg:rounded-bl-[80px] rounded-bl-[50px]"
              />
            </figure>
          </figure>
        </div>
        <div className="col-span-2 md:col-span-1 h-full flex flex-col justify-center md:justify-start">
          <h2 className="text-primary text-heading2 font-extrabold 2xl:mt-28">
            {t.home.about.heading}
          </h2>
          <article className="text-body mt-6">{t.home.about.content}</article>
          <Link
            href={localePath(locale, "/tentang-kami")}
            className="lg:mt-20 mt-12  bg-accent text-primary w-28 h-12 md:w-44 md:h-16 rounded-tl-[28px] rounded-tr-0 rounded-br-[28px] rounded-bl-0 flex items-center justify-center gap-1"
          >
            <p className="text-body">{t.common.jelajahi}</p>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 640"
              className="md:w-4 w-3"
            >
              <path
                fill="#2a3324"
                d="M598.6 342.6C611.1 330.1 611.1 309.8 598.6 297.3L470.6 169.3C458.1 156.8 437.8 156.8 425.3 169.3C412.8 181.8 412.8 202.1 425.3 214.6L498.7 288L64 288C46.3 288 32 302.3 32 320C32 337.7 46.3 352 64 352L498.7 352L425.3 425.4C412.8 437.9 412.8 458.2 425.3 470.7C437.8 483.2 458.1 483.2 470.6 470.7L598.6 342.7z"
              />
            </svg>
          </Link>
        </div>
      </section>
      <section
        id="proyek"
        className="w-screen lg:min-h-screen 2xl:min-h-261.75 min-h-160 px-0 md:px-0 py-20 text-background bg-background text-primary"
      >
        <div className="px-12 md:px-0">
          <h2 className="text-heading2 text-center font-extrabold lg:mt-2 ">
            {t.home.program.heading}
          </h2>
          <p className="text-body text-center">{t.home.program.subheading}</p>
        </div>

        <div className="relative mx-auto lg:mt-20 mt-12 w-[88vw] max-w-sm md:max-w-3xl lg:max-w-6xl 2xl:max-w-[88rem] aspect-square md:aspect-[4/3] lg:aspect-[16/9] 2xl:aspect-[2/1] [--g:0.75rem] md:[--g:1.25rem] lg:[--g:1.75rem]">
          {projects.slice(0, 4).map((p, index) => {
            const tile = PROJECT_TILES[index];
            return (
              <figure
                key={p.title}
                style={tile.style}
                className={`group absolute isolate z-0 overflow-hidden rounded-2xl md:rounded-3xl lg:rounded-[2rem] ${tile.fallback}`}
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1536px) 560px, 780px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/70 to-transparent" />

                {/* Pembungkus: yang mengatur posisi & ukuran, bukan ScrollBtn */}
                <div style={{ position: "absolute", inset: 0, zIndex: 20 }}>
                  <ScrollBtn
                    href={p.href}
                    className="block h-full w-full cursor-pointer"
                  >
                    <span className="sr-only">{p.title}</span>
                  </ScrollBtn>

                  {/* Teks di luar ScrollBtn, tidak menangkap klik, jadi klik tembus ke ScrollBtn */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      [tile.captionSide]: 0,
                      maxWidth: "58%",
                      padding: "clamp(1rem, 2.2vw, 2rem)",
                      textAlign: tile.captionSide,
                      pointerEvents: "none",
                    }}
                    className="text-xs md:text-base lg:text-lg 2xl:text-xl font-semibold leading-snug text-white wrap-break-word"
                  >
                    {p.title}
                  </span>
                </div>
              </figure>
            );
          })}
          {projects[4] && (
            <figure
              style={CIRCLE_STYLE}
              className="group absolute isolate z-10 h-[40%] lg:h-[48%] aspect-square -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[0.5rem] md:border-[0.9rem] lg:border-[1.1rem] border-background "
            >
              <Image
                src={projects[4].image}
                alt={projects[4].title}
                fill
                sizes="(max-width: 768px) 35vw, 360px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/20" />

              <div style={{ position: "absolute", inset: 0, zIndex: 20 }}>
                <ScrollBtn
                  href={projects[4].href}
                  className="block h-full w-full cursor-pointer"
                >
                  <span className="sr-only">{projects[4].title}</span>
                </ScrollBtn>

                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    padding: "14% 20% 0",
                    textAlign: "center",
                    pointerEvents: "none",
                  }}
                  className="text-[10px] md:text-sm lg:text-lg 2xl:text-xl font-semibold leading-snug text-white wrap-break-word  "
                >
                  {projects[4].title}
                </span>
              </div>
            </figure>
          )}
          ]
        </div>
      </section>
      <section
        id="tradisi"
        className="w-screen lg:h-screen 2xl:h-270.75 md:min-h-140 min-h-90 grid grid-cols-2"
      >
        <figure className="col-span-1 relative w-full lg:h-screen 2xl:h-270.75 md:min-h-140 min-h-90">
          <Image
            src="/penjor.webp"
            alt="Penjor"
            sizes="50vw"
            width={1365}
            height={2000}
            className="object-cover w-full h-full"
          />
          <div className="overlay absolute w-full h-full inset-0 top-0 left-0 bg-black opacity-50 z-0" />
          <div className="z-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <h2 className="text-background text-center text-heading2">
              {t.traditions.penjor.heading}
            </h2>
            <ScrollBtn
              href="/tradisi#penjor"
              className="lg:mt-3 mt-8 mx-auto bg-transparent border-2 border-background text-background w-28 h-12 md:w-44 md:h-16 rounded-tl-[28px] rounded-tr-0 rounded-br-[28px] rounded-bl-0 flex items-center justify-center gap-1"
            >
              <p className="text-body">{t.common.jelajahi}</p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                className="md:w-4 w-3"
              >
                <path
                  fill="#f8f7f2"
                  d="M598.6 342.6C611.1 330.1 611.1 309.8 598.6 297.3L470.6 169.3C458.1 156.8 437.8 156.8 425.3 169.3C412.8 181.8 412.8 202.1 425.3 214.6L498.7 288L64 288C46.3 288 32 302.3 32 320C32 337.7 46.3 352 64 352L498.7 352L425.3 425.4C412.8 437.9 412.8 458.2 425.3 470.7C437.8 483.2 458.1 483.2 470.6 470.7L598.6 342.7z"
                />
              </svg>
            </ScrollBtn>
          </div>
        </figure>
        <figure className="col-span-1 relative lg:h-screen 2xl:h-270.75 md:min-h-140 min-h-90">
          <Image
            src="/ruang-1.webp"
            alt="Tata Ruang Pura"
            sizes="50vw"
            width={1365}
            height={2000}
            className="object-cover w-full h-full"
          />
          <div className="overlay absolute inset-0 top-0 w-full h-full bg-black opacity-35 z-0" />
          <div className="z-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <h2 className="text-background text-center text-heading2">
              {t.traditions.ruang.heading}
            </h2>
            <ScrollBtn
              href="/tradisi#tata-ruang"
              className="lg:mt-3 mt-8 mx-auto bg-transparent border-2 border-background text-background w-28 h-12 md:w-44 md:h-16 rounded-tl-[28px] rounded-tr-0 rounded-br-[28px] rounded-bl-0 flex items-center justify-center gap-1"
            >
              <p className="text-body">{t.common.jelajahi}</p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 640"
                className="md:w-4 w-3"
              >
                <path
                  fill="#f8f7f2"
                  d="M598.6 342.6C611.1 330.1 611.1 309.8 598.6 297.3L470.6 169.3C458.1 156.8 437.8 156.8 425.3 169.3C412.8 181.8 412.8 202.1 425.3 214.6L498.7 288L64 288C46.3 288 32 302.3 32 320C32 337.7 46.3 352 64 352L498.7 352L425.3 425.4C412.8 437.9 412.8 458.2 425.3 470.7C437.8 483.2 458.1 483.2 470.6 470.7L598.6 342.7z"
                />
              </svg>
            </ScrollBtn>
          </div>
        </figure>
      </section>
      <section
        id="alam"
        className="bg-background w-screen lg:h-screen 2xl:h-261.75 min-h-160 px-12 gap-12 grid grid-cols-2 lg:px-12 justify-items-center items-center"
      >
        <h2 className="mt-12 text-heading2 text-center col-span-2">
          {t.home.alam.heading}
        </h2>
        <div className="col-span-2 md:col-span-1">
          <figure className="relative grid grid-cols-3 2xl:gap-3 lg:gap-1 gap-1">
            {views.map((v, index) => (
              <Image
                key={index}
                src={v}
                alt="Pesona Alam Desan Karang Dalem Tua"
                sizes="(max-width: 759px) 104px, (max-width: 1024px) 128px, (max-width: 1279px) 144px, 208px"
                width={1000}
                height={1000}
                className="object-cover aspect-square 2xl:w-52 2xl:h-52 lg:w-36 lg:h-36 md:w-32 md:h-32 w-26 h-26 col-span-1 rounded-xl md:rounded-4xl"
              />
            ))}
          </figure>
        </div>
        <div className="col-span-2 md:col-span-1 2xl:pe-32 lg:pe-12">
          <article
            dangerouslySetInnerHTML={{ __html: `${t.home.alam.content}` }}
            className="text-body"
          ></article>
        </div>
      </section>
      <LatestBlogs />
      <section className="w-screen lg:h-170 md:h-150 h-120 lg:px-12 2xl:px-32 md:px-12 px-5 py-12">
        <Divider />
      </section>
    </main>
  );
}
