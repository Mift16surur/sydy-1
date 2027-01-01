import type {
  AdminUser,
  DashboardSummary,
  Inquiry,
  LandingData,
  PortfolioProject,
  PricingPackage,
  SiteSetting,
} from "@/types";
import { getAdminToken } from "./auth";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8787";

export const DEFAULT_LANDING_DATA: LandingData = {
  settings: {
    id: "default",
    brandName: "SYDY",
    brandTagline: "SOLUTIONS",
    heroBadge: "JASA PEMBUATAN WEBSITE & APLIKASI",
    heroTitlePrefix: "Solusi Digital Profesional untuk",
    heroTitleHighlight: "Pertumbuhan Bisnis",
    heroTitleSuffix: "Anda",
    heroSubtitle:
      "SYDY membantu UMKM, klinik, apotek, sekolah, dan perusahaan membangun website serta aplikasi yang modern, cepat, dan mudah dikelola.",
    statsProjects: "50+",
    statsProjectsLabel: "Proyek Selesai",
    statsExperience: "3+",
    statsExperienceLabel: "Tahun Pengalaman",
    statsSatisfaction: "100%",
    statsSatisfactionLabel: "Kepuasan Klien",
    aboutEyebrow: "TENTANG KAMI",
    aboutTitle: "Partner Teknologi Terpercaya untuk Bisnis Anda",
    aboutParagraph1:
      "SYDY adalah perusahaan pengembangan web dan perangkat lunak profesional yang berfokus menciptakan solusi digital inovatif. Berawal dari dedikasi terhadap kualitas rekayasa perangkat lunak, kami berkembang menjadi tim yang membangun pengalaman digital bermakna.",
    aboutParagraph2:
      "Bagi kami, pengembangan perangkat lunak bukan sekadar menulis kode, tetapi memahami kebutuhan pengguna dan menghadirkan solusi yang memberikan nilai nyata bagi pertumbuhan bisnis Anda.",
    promoBadge: "PROMO TERBATAS",
    promoTitle: "Paket Website Landing Page",
    promoDescription:
      "Website landing page responsif dengan desain modern, SEO friendly, dan gratis domain .my.id.",
    promoPrice: 700000,
    promoPriceLabel: "Mulai dari",
    promoCtaText: "Ambil Promo",
    promoActive: true,
    contactEmail: "hello@sydy.id",
    contactWhatsapp1: "+62 895-3839-48902",
    contactWhatsapp2: "+62 899-0344-543",
    contactAddress:
      "Jl. Rumah Sakit No. 1, Karangendep, Kedunggede, Banyumas, Jawa Tengah, Indonesia",
    contactMapEmbedUrl:
      "https://www.google.com/maps?q=Banyumas,+Jawa+Tengah,+Indonesia&output=embed",
    footerDescription:
      "Perusahaan pengembangan web profesional yang membantu bisnis tumbuh melalui website dan aplikasi yang modern, cepat, dan andal.",
    footerLocation: "Banyumas, Jawa Tengah, Indonesia",
  },
  packages: [
    {
      id: "pkg-standar",
      name: "Paket Standar",
      slug: "paket-standar",
      description: "Cocok untuk usaha kecil yang ingin mulai hadir secara online.",
      price: 1000000,
      pricePrefix: null,
      renewalPrice: 700000,
      renewalText: "Perpanjangan tahun berikutnya Rp 700.000",
      isPopular: false,
      badgeText: null,
      ctaText: "Pilih Paket Standar",
      sortOrder: 1,
      isActive: true,
      features: [
        { label: "Free Domain", detail: "my.id / .com" },
        { label: "SSL / HTTPS", detail: "Gratis" },
        { label: "Halaman Website", detail: "3 halaman" },
        { label: "Revisi Website", detail: "2x" },
        { label: "Responsive Design" },
        { label: "Contact Form" },
      ],
    },
    {
      id: "pkg-medium",
      name: "Paket Medium",
      slug: "paket-medium",
      description:
        "Untuk bisnis berkembang yang membutuhkan halaman admin dan fitur lengkap.",
      price: 1700000,
      pricePrefix: null,
      renewalPrice: 900000,
      renewalText: "Perpanjangan tahun berikutnya Rp 900.000",
      isPopular: true,
      badgeText: "PALING POPULER",
      ctaText: "Pilih Paket Medium",
      sortOrder: 2,
      isActive: true,
      features: [
        { label: "Free Domain", detail: ".com / .co.id / .web.id / .id" },
        { label: "SSL / HTTPS", detail: "Gratis" },
        { label: "Halaman Website", detail: "5 - 10 halaman" },
        { label: "Revisi Website", detail: "3x" },
        { label: "Halaman Admin" },
        { label: "Responsive Design" },
        { label: "Contact Form" },
        { label: "Integrasi Google Maps" },
      ],
    },
    {
      id: "pkg-custom",
      name: "Paket Custom",
      slug: "paket-custom",
      description:
        "Solusi website atau aplikasi yang dirancang khusus sesuai kebutuhan Anda.",
      price: 2500000,
      pricePrefix: "Mulai",
      renewalPrice: 1500000,
      renewalText: "Perpanjangan tahun berikutnya Rp 1.500.000",
      isPopular: false,
      badgeText: null,
      ctaText: "Pilih Paket Custom",
      sortOrder: 3,
      isActive: true,
      features: [
        { label: "Free Domain", detail: ".com / .co.id / .id / .sch.id / .org" },
        { label: "SSL / HTTPS", detail: "Gratis" },
        { label: "Custom Website" },
        { label: "Halaman Admin" },
        { label: "Responsive Design" },
        { label: "Contact Form" },
        { label: "Free Desain Logo" },
        { label: "Free Maintenance 1 Bulan" },
        { label: "Integrasi Google Maps" },
      ],
    },
  ],
  projects: [
    {
      id: "proj-larizo",
      slug: "larizo-pos",
      title: "Larizo POS",
      category: "Retail",
      shortDescription:
        "Aplikasi Point of Sale untuk toko dengan fitur manajemen stok, penjualan, dan laporan keuangan.",
      fullDescription:
        "Larizo POS dirancang untuk membantu pemilik toko ritel mengelola transaksi kasir dengan cepat, memantau stok barang secara real-time, mencetak struk thermal, serta menghasilkan laporan laba rugi harian dan bulanan secara otomatis.",
      clientName: "Larizo Retail Group",
      demoUrl: "https://larizo.sydy.id",
      demoLabel: "larizo.sydy.id",
      iconName: "shopping-cart",
      accentColor: "blue",
      isFeatured: true,
      techStack: ["Next.js", "TypeScript", "Hono", "PostgreSQL", "Tailwind CSS"],
      highlights: [
        "Transaksi kasir cepat dengan dukungan barcode scanner",
        "Manajemen stok multi-cabang & notifikasi stok menipis",
        "Laporan penjualan, omzet, dan laba rugi otomatis",
        "Manajemen hak akses kasir, admin, dan pemilik",
      ],
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: "proj-apotokin",
      slug: "apotokin",
      title: "Apotokin",
      category: "Farmasi",
      shortDescription:
        "Aplikasi Point of Sale khusus apotek dengan fitur manajemen stok obat, penjualan, dan laporan keuangan.",
      fullDescription:
        "Apotokin adalah sistem informasi manajemen apotek yang memudahkan pencatatan batch obat, pemantauan tanggal kedaluwarsa (expired date), penjualan resep maupun non-resep, serta pelaporan stok sesuai standar operasional farmasi.",
      clientName: "Jaringan Apotek Sehat",
      demoUrl: "https://apotokin.sydy.id",
      demoLabel: "apotokin.sydy.id",
      iconName: "flask",
      accentColor: "emerald",
      isFeatured: true,
      techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Cloudflare"],
      highlights: [
        "Pelacakan batch dan peringatan otomatis obat mendekati kadaluarsa",
        "Konversi satuan obat (box, strip, tablet) otomatis",
        "Pencatatan resep dokter & riwayat pembelian pasien",
        "Laporan stok opname dan keuangan siap ekspor Excel/PDF",
      ],
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: "proj-klinikin",
      slug: "klinikin",
      title: "Klinikin",
      category: "Kesehatan",
      shortDescription:
        "Sistem informasi klinik untuk digitalisasi manajemen klinik, dengan pencatatan yang rapi dan mudah diakses.",
      fullDescription:
        "Klinikin mendigitalisasi seluruh alur pelayanan klinik mulai dari pendaftaran pasien, antrean poli, rekam medis elektronik (RME), integrasi farmasi internal, hingga kasir dan laporan kunjungan.",
      clientName: "Klinik Pratama Medika",
      demoUrl: "https://klinikin.sydy.id",
      demoLabel: "klinikin.sydy.id",
      iconName: "heart-pulse",
      accentColor: "rose",
      isFeatured: false,
      techStack: ["Next.js", "Hono", "PostgreSQL", "Tailwind CSS"],
      highlights: [
        "Rekam Medis Elektronik (RME) terstruktur dan aman",
        "Manajemen jadwal dokter dan antrean multi-poli",
        "Terintegrasi dengan modul farmasi dan kasir klinik",
        "Dashboard analitik kunjungan pasien harian & bulanan",
      ],
      sortOrder: 3,
      isPublished: true,
    },
    {
      id: "proj-company-profile",
      slug: "company-profile",
      title: "Company Profile",
      category: "Korporat",
      shortDescription:
        "Website company profile modern untuk menampilkan layanan, portofolio, dan informasi perusahaan secara profesional.",
      fullDescription:
        "Template dan sistem website company profile yang dibangun dengan performa tinggi, optimasi SEO menyeluruh, serta panel admin (CMS) yang memudahkan tim perusahaan memperbarui konten kapan saja.",
      clientName: "PT Nusantara Karya",
      demoUrl: "https://companyprofile.sydy.id",
      demoLabel: "companyprofile.sydy.id",
      iconName: "building",
      accentColor: "violet",
      isFeatured: false,
      techStack: ["Next.js", "Tailwind CSS", "Cloudflare Pages", "Hono API"],
      highlights: [
        "Skor performa Lighthouse 95+ dan ramah SEO",
        "Panel admin intuitif untuk update layanan & portofolio",
        "Integrasi WhatsApp CTA, form konsultasi, dan Google Maps",
        "Desain responsif optimal di desktop, tablet, dan mobile",
      ],
      sortOrder: 4,
      isPublished: true,
    },
    {
      id: "proj-sikola",
      slug: "sikola",
      title: "Sikola",
      category: "Pendidikan",
      shortDescription:
        "Sistem manajemen keuangan sekolah yang transparan dan dapat diakses secara online oleh setiap wali murid.",
      fullDescription:
        "Sikola membantu bendahara dan pihak sekolah mengelola tagihan SPP, uang gedung, dan pembayaran kegiatan secara transparan, lengkap dengan portal wali murid untuk melihat riwayat pembayaran secara real-time.",
      clientName: "Yayasan Pendidikan Cendekia",
      demoUrl: "https://sikola.sydy.id",
      demoLabel: "sikola.sydy.id",
      iconName: "graduation-cap",
      accentColor: "amber",
      isFeatured: false,
      techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
      highlights: [
        "Manajemen tagihan SPP & pembayaran per kelas otomatis",
        "Notifikasi status pembayaran ke wali murid",
        "Bukti pembayaran digital (kwitansi PDF otomatis)",
        "Rekapitulasi kas sekolah harian, bulanan, dan tahunan",
      ],
      sortOrder: 5,
      isPublished: true,
    },
    {
      id: "proj-simantri",
      slug: "simantri",
      title: "Simantri",
      category: "Layanan Publik",
      shortDescription:
        "Sistem informasi manajemen antrean yang cocok untuk klinik, apotek, bank, dan layanan publik lainnya.",
      fullDescription:
        "Simantri menghadirkan pengalaman antrean modern dengan layar display TV, pemanggilan suara otomatis, loket multi-layanan, serta statistik waktu tunggu untuk meningkatkan kepuasan pelanggan.",
      clientName: "Unit Layanan Terpadu",
      demoUrl: "https://simantri.sydy.id",
      demoLabel: "simantri.sydy.id",
      iconName: "users",
      accentColor: "cyan",
      isFeatured: false,
      techStack: ["Next.js", "Hono", "WebSockets", "Tailwind CSS"],
      highlights: [
        "Display layar antrean real-time dengan panggilan suara",
        "Dukungan multi-loket dan multi-kategori layanan",
        "Cetak nomor antrean thermal atau ambil via QR Code",
        "Laporan durasi pelayanan dan kepadatan jam sibuk",
      ],
      sortOrder: 6,
      isPublished: true,
    },
  ],
};

async function apiFetch<T>(
  path: string,
  options: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  const { auth = false, headers, ...rest } = options;
  const reqHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...(headers as Record<string, string> | undefined),
  };

  if (auth) {
    const token = getAdminToken();
    if (token) {
      reqHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: reqHeaders,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request gagal (${res.status})`);
  }
  return data as T;
}

export async function fetchLandingData(): Promise<LandingData> {
  try {
    const data = await apiFetch<{
      settings: SiteSetting | null;
      packages: PricingPackage[];
      projects: PortfolioProject[];
    }>("/api/landing", { next: { revalidate: 30 } } as RequestInit);

    return {
      settings: data.settings ?? DEFAULT_LANDING_DATA.settings,
      packages:
        data.packages && data.packages.length > 0
          ? data.packages
          : DEFAULT_LANDING_DATA.packages,
      projects:
        data.projects && data.projects.length > 0
          ? data.projects
          : DEFAULT_LANDING_DATA.projects,
    };
  } catch {
    return DEFAULT_LANDING_DATA;
  }
}

export async function fetchProjectBySlug(slug: string): Promise<{
  project: PortfolioProject | null;
  related: PortfolioProject[];
}> {
  try {
    const data = await apiFetch<{
      project: PortfolioProject;
      related: PortfolioProject[];
    }>(`/api/projects/${encodeURIComponent(slug)}`, {
      next: { revalidate: 30 },
    } as RequestInit);
    return data;
  } catch {
    const found =
      DEFAULT_LANDING_DATA.projects.find((p) => p.slug === slug) ?? null;
    const related = DEFAULT_LANDING_DATA.projects
      .filter((p) => p.slug !== slug)
      .slice(0, 3);
    return { project: found, related };
  }
}

export async function submitInquiry(payload: {
  name: string;
  email: string;
  phone: string;
  company?: string;
  packageName?: string;
  message: string;
}): Promise<{ message: string }> {
  return apiFetch<{ message: string }>("/api/inquiries", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// --- Admin API ---

export async function adminLogin(
  email: string,
  password: string
): Promise<{ token: string; user: AdminUser }> {
  return apiFetch<{ token: string; user: AdminUser }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function fetchAdminSummary(): Promise<DashboardSummary> {
  return apiFetch<DashboardSummary>("/api/admin/summary", { auth: true });
}

export async function fetchAdminSettings(): Promise<{ settings: SiteSetting }> {
  return apiFetch<{ settings: SiteSetting }>("/api/admin/settings", {
    auth: true,
  });
}

export async function updateAdminSettings(
  payload: Partial<SiteSetting>
): Promise<{ settings: SiteSetting }> {
  return apiFetch<{ settings: SiteSetting }>("/api/admin/settings", {
    method: "PUT",
    auth: true,
    body: JSON.stringify(payload),
  });
}

export async function fetchAdminPackages(): Promise<{
  packages: PricingPackage[];
}> {
  return apiFetch<{ packages: PricingPackage[] }>("/api/admin/packages", {
    auth: true,
  });
}

export async function createAdminPackage(
  payload: Omit<PricingPackage, "id">
): Promise<{ package: PricingPackage }> {
  return apiFetch<{ package: PricingPackage }>("/api/admin/packages", {
    method: "POST",
    auth: true,
    body: JSON.stringify(payload),
  });
}

export async function updateAdminPackage(
  id: string,
  payload: Partial<PricingPackage>
): Promise<{ package: PricingPackage }> {
  return apiFetch<{ package: PricingPackage }>(`/api/admin/packages/${id}`, {
    method: "PUT",
    auth: true,
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminPackage(id: string): Promise<void> {
  await apiFetch(`/api/admin/packages/${id}`, {
    method: "DELETE",
    auth: true,
  });
}

export async function fetchAdminProjects(): Promise<{
  projects: PortfolioProject[];
}> {
  return apiFetch<{ projects: PortfolioProject[] }>("/api/admin/projects", {
    auth: true,
  });
}

export async function createAdminProject(
  payload: Omit<PortfolioProject, "id">
): Promise<{ project: PortfolioProject }> {
  return apiFetch<{ project: PortfolioProject }>("/api/admin/projects", {
    method: "POST",
    auth: true,
    body: JSON.stringify(payload),
  });
}

export async function updateAdminProject(
  id: string,
  payload: Partial<PortfolioProject>
): Promise<{ project: PortfolioProject }> {
  return apiFetch<{ project: PortfolioProject }>(`/api/admin/projects/${id}`, {
    method: "PUT",
    auth: true,
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminProject(id: string): Promise<void> {
  await apiFetch(`/api/admin/projects/${id}`, {
    method: "DELETE",
    auth: true,
  });
}

export async function fetchAdminInquiries(): Promise<{ inquiries: Inquiry[] }> {
  return apiFetch<{ inquiries: Inquiry[] }>("/api/admin/inquiries", {
    auth: true,
  });
}

export async function updateAdminInquiry(
  id: string,
  payload: { status?: Inquiry["status"]; notes?: string | null }
): Promise<{ inquiry: Inquiry }> {
  return apiFetch<{ inquiry: Inquiry }>(`/api/admin/inquiries/${id}`, {
    method: "PUT",
    auth: true,
    body: JSON.stringify(payload),
  });
}

export async function deleteAdminInquiry(id: string): Promise<void> {
  await apiFetch(`/api/admin/inquiries/${id}`, {
    method: "DELETE",
    auth: true,
  });
}
