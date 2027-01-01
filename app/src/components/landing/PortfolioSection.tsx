import Link from "next/link";
import {
  Building2,
  ExternalLink,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { PortfolioProject } from "@/types";

interface PortfolioSectionProps {
  projects: PortfolioProject[];
}

function getProjectIcon(name: string) {
  switch (name) {
    case "shopping-cart":
      return ShoppingCart;
    case "flask":
      return FlaskConical;
    case "heart-pulse":
      return HeartPulse;
    case "building":
      return Building2;
    case "graduation-cap":
      return GraduationCap;
    case "users":
      return Users;
    default:
      return Globe;
  }
}

function getAccentClasses(color: string) {
  switch (color) {
    case "emerald":
      return "bg-emerald-50 text-emerald-600";
    case "rose":
      return "bg-rose-50 text-rose-600";
    case "violet":
      return "bg-violet-50 text-violet-600";
    case "amber":
      return "bg-amber-50 text-amber-600";
    case "cyan":
      return "bg-cyan-50 text-cyan-600";
    default:
      return "bg-blue-50 text-blue-600";
  }
}

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  return (
    <section id="proyek" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] text-blue-600 uppercase">
            PORTOFOLIO
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Produk & Proyek yang Telah Kami Bangun
          </h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Solusi siap pakai untuk berbagai industri. Coba langsung versi
            demonya.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const Icon = getProjectIcon(project.iconName);
            const accent = getAccentClasses(project.accentColor);

            return (
              <div
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl",
                        accent
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {project.isFeatured && (
                        <Badge variant="default" className="text-[10px]">
                          Unggulan
                        </Badge>
                      )}
                      <Badge variant="secondary" className="text-[10px]">
                        {project.category}
                      </Badge>
                    </div>
                  </div>

                  <Link href={`/portfolio/${project.slug}`} className="block">
                    <h3 className="mt-5 text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="truncate text-[11px] font-medium text-slate-400">
                    {project.demoLabel || `${project.slug}.sydy.id`}
                  </span>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700"
                  >
                    Lihat Demo
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
