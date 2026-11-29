// Konfigurasi bahasa + kamus terjemahan (dipakai server dan client component)

export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "id";
export const LOCALE_COOKIE = "locale";

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);

// Bahasa Indonesia = sumber bentuk kamus. Bahasa lain wajib punya kunci yang sama (dicek TypeScript).
const id = {
  nav: {
    home: "Beranda",
    tentang: "Tentang",
    tradition: "Tradisi",
    program: "Programs",
    blog: "Artikel",
    contact: "Kontak",
  },
  common: {
    readMore: "Baca selengkapnya",
    viewAllBlogs: "Lihat semua blog",
    backToBlog: "Kembali ke blog",
    loading: "Memuat...",
    jelajahi: "Jelajahi",
    hubungi: "HUBUNGI DESA",
    navigasi: "NAVIGASI",
    lokasi: "LOKASI",
  },
  programs: {
    heading: "PROGRAM KAMI",
    jalak: "Penangkaran Jalak Bali",
    perak: "Kerajinan Perak",
    biogas: "Biogas",
    lebah: "Budidaya Lebah Madu",
    daur: "Kerajinan Daur Ulang",
  },
  traditions: {
    heading: "TRADISI",
    penjor: {
      heading: "Penjor Galungan",
    },
    ruang: {
      heading: "Tata Ruang Pura",
    },
  },
  home: {
    hero: {
      desa: "DESA ADAT<br>KARANG DALEM TUA",
      subheading:
        "Website resmi Desa Karang Dalem Tua, Bali. Kenali program unggulan desa: pengkaderan Jalak Bali, budidaya lebah madu, biogas, kerajinan daur ulang, dan kerajinan perak.",
    },
    about: {
      heading: "Mengenal Desa Adat Karang Dalem Tua",
      content:
        "Desa Adat Karang Dalem Tua terletak di wilayah Perbekelan Bongkasa Pertiwi, Kecamatan Abiansemal, Kabupaten Badung, Bali. Desa ini dikenal sebagai kawasan yang masih menjaga kelestarian adat, budaya, dan spiritualitas Bali secara utuh. Kehidupan masyarakat bertumpu pada keseimbangan antara manusia, alam, dan Tuhan, dengan lingkungan yang masih asri, pertanian tradisional, serta nilai gotong royong (ngayah) yang tetap hidup hingga kini. Karang Dalem Tua menghadirkan pengalaman Bali yang autentik, tenang, dan sarat makna budaya.",
    },
    program: {
      heading: "APA YANG KAMI KERJAKAN",
      subheading: "Ragam Kegiatan yang Kami Jaga dan Kembangkan",
    },
    alam: {
      heading: "SEKILAS PESONA ALAM KAMI",
      content:
        "Karang Dalem Tua menawarkan suasana pedesaan Bali yang alami, tenang, dan asri. Hamparan persawahan, aliran Sungai Ayung, serta kehidupan tradisional desa menciptakan pengalaman wisata yang autentik dan menenangkan.<br><br>Berbagai aktivitas dapat dilakukan seperti trekking alam, wisata pertanian, eksplorasi budaya desa, serta menikmati panorama pedesaan. Waktu terbaik untuk berkunjung adalah pada musim kemarau, antara April hingga Oktober, ketika alam berada pada kondisi paling indah.",
    },
    cta: {
      heading: "Ingin Tau Lebih Lanjut?",
      content:
        "esa Adat Karang Dalem Tua membuka diri bagi siapa pun yang ingin merasakan kehidupan desa Bali yang autentik, harmonis, dan sarat nilai budaya. Dengan perpaduan tradisi, alam, dan masyarakat yang ramah, desa ini menghadirkan pengalaman yang bukan sekadar wisata, tetapi perjalanan memahami kehidupan Bali yang sesungguhnya.",
    },
    latestBlogs: "Artikel terbaru",
    latestBlogsDesc:
      "Tulisan dan informasi terbaru yang baru saja kami terbitkan.",
    noBlogs: "Belum ada artikel yang diterbitkan.",
    loadError: "Gagal memuat blog. Silakan coba lagi nanti.",
  },
  about: {
    h1: "TENTANG KAMI",
    sejarah: {
      heading: "MENGENAL DESA KARANG DALEM TUA",
      content:
        "Desa Adat Karang Dalem Tua di Bongkasa Pertiwi, Badung, tetap memelihara adat, budaya, dan spiritualitas Bali secara utuh. Berlandaskan keseimbangan manusia, alam, dan Tuhan, desa asri ini menawarkan pengalaman Bali yang tenang, autentik, serta kaya nilai tradisi.",
    },
    warisan: {
      heading: "WARISAN AGUNG KERAJAAN MENGWI",
      content:
        "Berakar dari era Kerajaan Mengwi, Desa Adat Karang Dalem Tua menjaga kelestarian struktur Kahyangan Tiga dan tata ruang sakral, sekaligus mengembangkan pariwisata berbasis masyarakat yang menyatukan tradisi, alam, dan budaya Bali sejak 2010.",
    },
    profil: {
      heading: "PROFIL DESA",
      content:
        "Desa Adat Karang Dalem Tua memiliki luas wilayah sekitar 83 hektar dengan jumlah penduduk 359 jiwa yang terdiri dari 106 kepala keluarga. Struktur kehidupan masyarakat masih sangat erat dengan sistem adat dan kebersamaan sosial, di mana kegiatan desa dilaksanakan secara gotong royong berdasarkan nilai tradisi Bali.<br><br>Sebagian besar masyarakat bekerja sebagai petani yang memanfaatkan lahan pertanian dan tegalan, sementara sebagian lainnya bergerak di sektor pariwisata, kerajinan, dan usaha berbasis masyarakat. Kehidupan desa berjalan harmonis dengan alam dan adat istiadat yang tetap terjaga.<br><br>Desa dapat diakses dengan mudah melalui jalur darat menggunakan kendaraan pribadi maupun kendaraan pariwisata. Infrastruktur jalan desa cukup baik untuk mendukung aktivitas masyarakat dan kunjungan wisata.",
    },
    jejak: {
      heading: "JEJAK ABADI KARANG DALEM TUA",
      content:
        "Berdiri sejak masa Kerajaan Mengwi (1722–1740 M) dan dikukuhkan secara resmi pada 2023, Karang Dalem Tua bermakna tanah perjuangan keluar dari kesengsaraan. Dinamika sejarahnya berakar dari Pura Ulun Tegal, temuan arkeologis Pura Batu Megong, hingga pemugaran berkala yang memperkuat identitas spiritual dan budaya desa hingga kini.",
    },
  },
  tradition: {
    pageTitle: "TRADISI",
    empty: "Data tradisi belum tersedia.",
  },
  projects: {
    pageTitle: "PROYEK KAMI",
    empty: "Data proyek belum tersedia.",
  },
  blogs: {
    all: "Semua Artikel Kami",
    empty: "Belum Ada Artikel",
    heading: "SEMUA ARTIKEL KAMI",
  },
  blog: {
    notFoundTitle: "Blog tidak ditemukan",
    notFoundDesc:
      "Artikel yang Anda cari mungkin sudah dihapus atau alamatnya salah.",
    noImage: "Tidak Ada Gambar",
  },
};

export type Dictionary = typeof id;

const en: Dictionary = {
  nav: {
    home: "Home",
    tentang: "About",
    tradition: "Traditions",
    program: "Program",
    blog: "Blogs",
    contact: "Contact",
  },
  common: {
    readMore: "Read more",
    viewAllBlogs: "View all blogs",
    backToBlog: "Back to blog",
    loading: "Loading...",
    jelajahi: "Explore",
    hubungi: "CONTACT VILLAGE",
    navigasi: "NAVIGATION",
    lokasi: "LOCATION",
  },
  programs: {
    heading: "OUR PROGRAMS",
    jalak: "Bali Starling Conservation Breeding",
    perak: "Silver Craftsmanship",
    biogas: "Biogas Production",
    lebah: "Honeybee Farming",
    daur: "Recycled Crafts",
  },
  traditions: {
    heading: "TRADITIONS",
    penjor: {
      heading: "Penjor Galungan",
    },
    ruang: {
      heading: "Temple Spatial Layout",
    },
  },
  home: {
    hero: {
      desa: "KARANG DALEM TUA<br>TRADITIONAL VILLAGE",
      subheading:
        "The official website of Karang Dalem Tua Village, Bali. Discover the village’s flagship programs, including Bali Starling conservation breeding, honeybee cultivation, biogas production, recycled crafts, and silver craftsmanship.",
    },
    about: {
      heading: "Discover Karang Dalem Tua Traditional Village",
      content:
        "Karang Dalem Tua Traditional Village is located within the administrative area of Bongkasa Pertiwi Village, Abiansemal District, Badung Regency, Bali. The village is known for its commitment to preserving Balinese customs, culture, and spirituality. Community life is rooted in the harmony between people, nature, and God, reflected in its pristine surroundings, traditional agriculture, and the enduring spirit of mutual cooperation (ngayah). Karang Dalem Tua offers an authentic and peaceful Balinese experience, rich in cultural heritage and meaning.",
    },
    program: {
      heading: "WHAT WE DO",
      subheading: "A Variety of Initiatives We Preserve and Develop",
    },
    alam: {
      heading: "A GLIMPSE OF OUR NATURAL BEAUTY",
      content:
        "Karang Dalem Tua offers a peaceful, refreshing, and authentic Balinese countryside atmosphere. Expansive rice fields, the flowing Ayung River, and traditional village life create a unique and relaxing experience for visitors.<br><br>Visitors can enjoy a variety of activities, including nature trekking, agricultural tourism, village cultural exploration, and taking in the beautiful rural scenery. The best time to visit is during the dry season, from April to October, when the natural surroundings are at their most beautiful.",
    },
    cta: {
      heading: "Want to Learn More?",
      content:
        "Karang Dalem Tua Traditional Village welcomes everyone who wishes to experience authentic Balinese village life, rooted in harmony and rich cultural values. With its unique blend of tradition, nature, and warm hospitality, the village offers more than just a tourism destination—it is a journey into understanding the true essence of Balinese life.",
    },
    latestBlogs: "Latest Blogs",
    latestBlogsDesc: "The newest writings and updates we have just published.",
    noBlogs: "No articles have been published yet.",
    loadError: "Failed to load blogs. Please try again later.",
  },

  about: {
    h1: "ABOUT US",
    sejarah: {
      heading: "GET TO KNOW KARANG DALEM TUA VILLAGE",
      content:
        "Karang Dalem Tua Traditional Village, located in Bongkasa Pertiwi, Badung, continues to preserve Balinese customs, culture, and spirituality. Guided by the philosophy of harmony between people, nature, and God, this beautiful village offers a peaceful, authentic Balinese experience deeply rooted in traditional values.",
    },
    warisan: {
      heading: "THE GREAT HERITAGE OF THE MENGWI KINGDOM",
      content:
        "Rooted in the era of the Mengwi Kingdom, Karang Dalem Tua Traditional Village preserves the sacred structure of Kahyangan Tiga temples and traditional sacred spatial planning. Since 2010, the village has also developed community-based tourism that brings together Balinese traditions, nature, and cultural heritage.",
    },
    profil: {
      heading: "VILLAGE PROFILE",
      content:
        "Karang Dalem Tua Traditional Village covers an area of approximately 83 hectares, with a population of 359 people across 106 households. Community life remains closely connected to customary traditions and social solidarity, with village activities carried out collectively through the Balinese spirit of mutual cooperation.<br><br>Most residents work as farmers, utilizing agricultural land and dry fields, while others are involved in tourism, handicrafts, and community-based businesses. Village life continues to flourish in harmony with nature and well-preserved local customs.<br><br>The village is easily accessible by road using private vehicles or tourist transportation. Its road infrastructure is well-maintained, supporting both daily community activities and tourist visits.",
    },
    jejak: {
      heading: "THE ENDURING LEGACY OF KARANG DALEM TUA",
      content:
        "Dating back to the era of the Mengwi Kingdom (1722–1740 AD) and officially established in 2023, Karang Dalem Tua carries the meaning of a land shaped by the struggle to overcome hardship. Its historical journey is rooted in Pura Ulun Tegal, the archaeological discoveries at Pura Batu Megong, and periodic temple restoration efforts that continue to strengthen the village's spiritual and cultural identity to this day.",
    },
  },
  tradition: {
    pageTitle: "TRADITION",
    empty: "Tradition data is not available yet.",
  },
  projects: {
    pageTitle: "OUR PROJECTS",
    empty: "Project data is not available yet.",
  },
  blogs: {
    all: "Out Blogs",
    empty: "No Blog Yet",
    heading: "ALL OF OUR BLOGS",
  },
  blog: {
    notFoundTitle: "Blog not found",
    notFoundDesc:
      "The article you are looking for may have been removed or the address is wrong.",
    noImage: "No Image Yet",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { id, en };

// Pilih teks sesuai bahasa. Jika versi Inggris kosong, pakai versi Indonesia sebagai cadangan.
export const localized = (
  locale: Locale,
  idText: string,
  enText?: string | null,
): string =>
  locale === "en" && enText && enText.trim() !== "" ? enText : idText;

// ---- URL berbahasa: Indonesia tanpa awalan, Inggris diawali /en ----

// localePath("en", "/blog") -> "/en/blog" ; localePath("id", "/blog") -> "/blog"
export const localePath = (locale: Locale, path: string = "/"): string => {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "id") return clean;
  return clean === "/" ? "/en" : `/en${clean}`;
};

// stripLocale("/en/blog") -> "/blog" ; stripLocale("/en") -> "/"
export const stripLocale = (pathname: string): string => {
  if (pathname === "/en") return "/";
  return pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
};
