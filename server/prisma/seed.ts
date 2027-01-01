import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding SYDY database...");

  // 1. Default Admin
  const passwordHash = await bcrypt.hash("admin123", 10);
  await prisma.adminUser.upsert({
    where: { email: "admin@sydy.id" },
    update: {},
    create: {
      email: "admin@sydy.id",
      name: "Admin SYDY",
      passwordHash,
    },
  });

  // 2. Site Settings
  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {},
    create: {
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
  });

  // 3. Pricing Packages
  const packages = [
    {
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
  ];

  for (const pkg of packages) {
    await prisma.pricingPackage.upsert({
      where: { slug: pkg.slug },
      update: pkg,
      create: pkg,
    });
  }

  // 4. Portfolio Projects
  const projects = [
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
  ];

  for (const project of projects) {
    await prisma.portfolioProject.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  // 5. Sample Inquiry
  const inquiryCount = await prisma.inquiry.count();
  if (inquiryCount === 0) {
    await prisma.inquiry.create({
      data: {
        name: "Budi Santoso",
        email: "budi@apoteksehat.co.id",
        phone: "+62 812-3456-7890",
        company: "Apotek Sehat Sentosa",
        packageName: "Paket Medium",
        message:
          "Halo tim SYDY, kami tertarik membuat website profil apotek sekaligus demo aplikasi Apotokin.",
        status: "NEW",
      },
    });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
