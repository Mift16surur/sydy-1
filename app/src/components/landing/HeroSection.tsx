"use client";

import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { SiteSetting } from "@/types";

interface HeroSectionProps {
  settings: SiteSetting;
  onConsultClick: () => void;
}

const chartBars = [
  { label: "Sen", height: 42 },
  { label: "Sel", height: 64 },
  { label: "Rab", height: 48 },
  { label: "Kam", height: 78 },
  { label: "Jum", height: 62 },
  { label: "Sab", height: 92 },
  { label: "Min", height: 82 },
];

const heroChecks = [
  "Gratis Domain & SSL",
  "Desain Responsif",
  "SEO Friendly",
  "Support & Maintenance",
];

export function HeroSection({ settings, onConsultClick }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-[#070C1A] hero-grid pt-16 pb-20 lg:pt-24 lg:pb-28"
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-blue-600/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-indigo-600/10 blur-[100px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-blue-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            {settings.heroBadge}
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[52px]">
            {settings.heroTitlePrefix}{" "}
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              {settings.heroTitleHighlight}
            </span>{" "}
            {settings.heroTitleSuffix}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {settings.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              size="lg"
              onClick={onConsultClick}
              className="h-12 rounded-xl bg-blue-600 px-6 text-sm font-semibold shadow-lg shadow-blue-600/30 hover:bg-blue-500"
            >
              Konsultasi Gratis
              <ArrowRight className="h-4 w-4" />
            </Button>
            <a
              href="#proyek"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 text-sm font-semibold text-white transition-colors hover:border-slate-600 hover:bg-slate-800"
            >
              Lihat Portofolio
            </a>
          </div>

          <div className="mt-9 grid max-w-md grid-cols-2 gap-x-6 gap-y-3">
            {heroChecks.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Dashboard Mockup */}
        <div className="relative lg:col-span-6">
          <div className="relative rounded-2xl border border-white/10 bg-[#0F172A]/95 p-5 shadow-2xl shadow-black/50 backdrop-blur-sm">
            {/* Browser Bar */}
            <div className="flex items-center gap-2 border-b border-white/10 pb-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <div className="ml-3 flex-1 rounded-md bg-slate-900/90 px-3 py-1 text-[11px] text-slate-400 border border-white/5 truncate">
                https://bisnisanda.com/dashboard
              </div>
            </div>

            {/* KPI Mini Cards */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-slate-900/80 p-3.5">
                <p className="text-[10px] font-medium text-slate-400">
                  Penjualan
                </p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">
                  Rp 48,2 Jt
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-emerald-400">
                  +12.5%
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-900/80 p-3.5">
                <p className="text-[10px] font-medium text-slate-400">
                  Transaksi
                </p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">
                  1.284
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-emerald-400">
                  +8.1%
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-900/80 p-3.5">
                <p className="text-[10px] font-medium text-slate-400">
                  Pelanggan
                </p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">
                  862
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-emerald-400">
                  +4.2%
                </p>
              </div>
            </div>

            {/* Sales Bar Chart */}
            <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/80 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-slate-200">
                  Grafik Penjualan
                </p>
                <span className="text-[10px] text-slate-400">
                  7 hari terakhir
                </span>
              </div>

              <div className="mt-5 flex h-36 items-end justify-between gap-2.5 sm:gap-3.5">
                {chartBars.map((bar) => (
                  <div
                    key={bar.label}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                  >
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-blue-700 via-blue-500 to-sky-400 shadow-[0_0_18px_rgba(59,130,246,0.35)] transition-all duration-300 hover:brightness-110"
                      style={{ height: `${bar.height}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating SSL Trust Badge */}
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 shadow-xl shadow-slate-950/30 sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">
                Aman & Terpercaya
              </p>
              <p className="text-[11px] text-slate-500">SSL / HTTPS gratis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
