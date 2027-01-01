-- CreateTable
CREATE TABLE "AdminUser" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteSetting" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "brandName" TEXT NOT NULL DEFAULT 'SYDY',
    "brandTagline" TEXT NOT NULL DEFAULT 'SOLUTIONS',
    "heroBadge" TEXT NOT NULL DEFAULT 'JASA PEMBUATAN WEBSITE & APLIKASI',
    "heroTitlePrefix" TEXT NOT NULL DEFAULT 'Solusi Digital Profesional untuk',
    "heroTitleHighlight" TEXT NOT NULL DEFAULT 'Pertumbuhan Bisnis',
    "heroTitleSuffix" TEXT NOT NULL DEFAULT 'Anda',
    "heroSubtitle" TEXT NOT NULL DEFAULT 'SYDY membantu UMKM, klinik, apotek, sekolah, dan perusahaan membangun website serta aplikasi yang modern, cepat, dan mudah dikelola.',
    "statsProjects" TEXT NOT NULL DEFAULT '50+',
    "statsProjectsLabel" TEXT NOT NULL DEFAULT 'Proyek Selesai',
    "statsExperience" TEXT NOT NULL DEFAULT '3+',
    "statsExperienceLabel" TEXT NOT NULL DEFAULT 'Tahun Pengalaman',
    "statsSatisfaction" TEXT NOT NULL DEFAULT '100%',
    "statsSatisfactionLabel" TEXT NOT NULL DEFAULT 'Kepuasan Klien',
    "aboutEyebrow" TEXT NOT NULL DEFAULT 'TENTANG KAMI',
    "aboutTitle" TEXT NOT NULL DEFAULT 'Partner Teknologi Terpercaya untuk Bisnis Anda',
    "aboutParagraph1" TEXT NOT NULL,
    "aboutParagraph2" TEXT NOT NULL,
    "promoBadge" TEXT NOT NULL DEFAULT 'PROMO TERBATAS',
    "promoTitle" TEXT NOT NULL DEFAULT 'Paket Website Landing Page',
    "promoDescription" TEXT NOT NULL DEFAULT 'Website landing page responsif dengan desain modern, SEO friendly, dan gratis domain .my.id.',
    "promoPrice" INTEGER NOT NULL DEFAULT 700000,
    "promoPriceLabel" TEXT NOT NULL DEFAULT 'Mulai dari',
    "promoCtaText" TEXT NOT NULL DEFAULT 'Ambil Promo',
    "promoActive" BOOLEAN NOT NULL DEFAULT true,
    "contactEmail" TEXT NOT NULL DEFAULT 'hello@sydy.id',
    "contactWhatsapp1" TEXT NOT NULL DEFAULT '+62 895-3839-48902',
    "contactWhatsapp2" TEXT NOT NULL DEFAULT '+62 899-0344-543',
    "contactAddress" TEXT NOT NULL DEFAULT 'Jl. Rumah Sakit No. 1, Karangendep, Kedunggede, Banyumas, Jawa Tengah, Indonesia',
    "contactMapEmbedUrl" TEXT NOT NULL,
    "footerDescription" TEXT NOT NULL DEFAULT 'Perusahaan pengembangan web profesional yang membantu bisnis tumbuh melalui website dan aplikasi yang modern, cepat, dan andal.',
    "footerLocation" TEXT NOT NULL DEFAULT 'Banyumas, Jawa Tengah, Indonesia',
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PricingPackage" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "pricePrefix" TEXT,
    "renewalPrice" INTEGER,
    "renewalText" TEXT,
    "isPopular" BOOLEAN NOT NULL DEFAULT false,
    "badgeText" TEXT,
    "ctaText" TEXT NOT NULL DEFAULT 'Pilih Paket',
    "features" JSONB NOT NULL DEFAULT '[]',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PricingPackage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PortfolioProject" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "shortDescription" TEXT NOT NULL,
    "fullDescription" TEXT NOT NULL,
    "clientName" TEXT,
    "demoUrl" TEXT,
    "demoLabel" TEXT,
    "iconName" TEXT NOT NULL DEFAULT 'globe',
    "accentColor" TEXT NOT NULL DEFAULT 'blue',
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "techStack" JSONB NOT NULL DEFAULT '[]',
    "highlights" JSONB NOT NULL DEFAULT '[]',
    "imageUrl" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PortfolioProject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Inquiry" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "company" TEXT,
    "packageName" TEXT,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Inquiry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "PricingPackage_slug_key" ON "PricingPackage"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "PortfolioProject_slug_key" ON "PortfolioProject"("slug");
