export interface SiteSetting {
  id: string;
  brandName: string;
  brandTagline: string;
  heroBadge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroTitleSuffix: string;
  heroSubtitle: string;
  statsProjects: string;
  statsProjectsLabel: string;
  statsExperience: string;
  statsExperienceLabel: string;
  statsSatisfaction: string;
  statsSatisfactionLabel: string;
  aboutEyebrow: string;
  aboutTitle: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  promoBadge: string;
  promoTitle: string;
  promoDescription: string;
  promoPrice: number;
  promoPriceLabel: string;
  promoCtaText: string;
  promoActive: boolean;
  contactEmail: string;
  contactWhatsapp1: string;
  contactWhatsapp2: string;
  contactAddress: string;
  contactMapEmbedUrl: string;
  footerDescription: string;
  footerLocation: string;
}

export interface PackageFeature {
  label: string;
  detail?: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  pricePrefix?: string | null;
  renewalPrice?: number | null;
  renewalText?: string | null;
  isPopular: boolean;
  badgeText?: string | null;
  ctaText: string;
  features: PackageFeature[];
  sortOrder: number;
  isActive: boolean;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  clientName?: string | null;
  demoUrl?: string | null;
  demoLabel?: string | null;
  iconName: string;
  accentColor: string;
  isFeatured: boolean;
  techStack: string[];
  highlights: string[];
  imageUrl?: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string | null;
  packageName?: string | null;
  message: string;
  status: "NEW" | "CONTACTED" | "IN_PROGRESS" | "CLOSED";
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LandingData {
  settings: SiteSetting;
  packages: PricingPackage[];
  projects: PortfolioProject[];
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
}

export interface DashboardSummary {
  stats: {
    totalProjects: number;
    totalPackages: number;
    totalInquiries: number;
    newInquiries: number;
  };
  recentInquiries: Inquiry[];
}
