"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import type { SiteSetting } from "@/types";

interface FooterProps {
  settings: SiteSetting;
  onConsultClick: () => void;
}

export function Footer({ settings, onConsultClick }: FooterProps) {
  return (
    <footer className="bg-[#070C1A] text-slate-400">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo
              brandName={settings.brandName}
              tagline={settings.brandTagline}
              light
            />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-400">
              {settings.footerDescription}
            </p>
            <button
              type="button"
              onClick={onConsultClick}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300 cursor-pointer"
            >
              Mulai konsultasi gratis
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              NAVIGASI
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a href="#beranda" className="hover:text-white">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-white">
                  Tentang
                </a>
              </li>
              <li>
                <a href="#paket" className="hover:text-white">
                  Paket Website
                </a>
              </li>
              <li>
                <a href="#proyek" className="hover:text-white">
                  Proyek
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-white">
                  Kontak
                </a>
              </li>
              <li>
                <Link href="/admin" className="text-slate-500 hover:text-white">
                  Admin CMS
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold tracking-wider text-white uppercase">
              LAYANAN
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>Website Company Profile</li>
              <li>Landing Page</li>
              <li>Aplikasi Point of Sale</li>
              <li>Sistem Informasi Custom</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.brandName}{" "}
            {settings.brandTagline}. Hak cipta dilindungi.
          </p>
          <p>{settings.footerLocation}</p>
        </div>
      </div>
    </footer>
  );
}
