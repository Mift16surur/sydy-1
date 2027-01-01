import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Layers,
  MessageCircle,
} from "lucide-react";
import { fetchLandingData, fetchProjectBySlug } from "@/lib/api";
import { Logo } from "@/components/shared/Logo";
import { Badge } from "@/components/ui/badge";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ project, related }, landing] = await Promise.all([
    fetchProjectBySlug(slug),
    fetchLandingData(),
  ]);

  if (!project) {
    notFound();
  }

  const techStack = Array.isArray(project.techStack) ? project.techStack : [];
  const highlights = Array.isArray(project.highlights)
    ? project.highlights
    : [];
  const waHref = buildWhatsAppUrl(
    landing.settings.contactWhatsapp1,
    `Halo tim SYDY, saya tertarik dengan proyek ${project.title} dan ingin konsultasi lebih lanjut.`
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navy Header */}
      <header className="border-b border-white/10 bg-[#070C1A]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo
            brandName={landing.settings.brandName}
            tagline={landing.settings.brandTagline}
            light
          />
          <Link
            href="/#proyek"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke Portofolio
          </Link>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-[#070C1A] py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {project.isFeatured && <Badge variant="default">Unggulan</Badge>}
            <Badge variant="darkPill">{project.category}</Badge>
            {project.clientName && (
              <span className="text-xs text-slate-400">
                • Klien: {project.clientName}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            {project.shortDescription}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500"
              >
                Buka Demo ({project.demoLabel || "Live"})
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Pesan Solusi Serupa
            </a>
          </div>
        </div>
      </section>

      {/* Main Detail Content */}
      <main className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs">
              <h2 className="text-lg font-bold text-slate-900">
                Tentang Proyek
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {project.fullDescription}
              </p>
            </div>

            {highlights.length > 0 && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-xs">
                <h2 className="text-lg font-bold text-slate-900">
                  Fitur & Keunggulan Utama
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                Teknologi yang Digunakan
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <Badge key={tech} variant="blueSoft">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B1120] p-6 text-white shadow-lg">
              <h3 className="text-base font-bold">
                Ingin Sistem Seperti {project.title}?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Kami dapat menyesuaikan alur kerja, tampilan, dan fitur sesuai
                kebutuhan operasional bisnis Anda.
              </p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <MessageCircle className="h-4 w-4" />
                Konsultasi Gratis via WhatsApp
              </a>
            </div>
          </aside>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-extrabold text-slate-900">
              Proyek Lainnya
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/portfolio/${item.slug}`}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <Badge variant="secondary" className="text-[10px]">
                    {item.category}
                  </Badge>
                  <h3 className="mt-3 text-base font-bold text-slate-900 group-hover:text-blue-600">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-500">
                    {item.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
