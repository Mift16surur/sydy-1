"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Menu, Shield, X } from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  brandName: string;
  brandTagline: string;
  onConsultClick: () => void;
}

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Paket Website", href: "#paket" },
  { label: "Proyek", href: "#proyek" },
  { label: "Kontak", href: "#kontak" },
];

export function Navbar({
  brandName,
  brandTagline,
  onConsultClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070C1A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo brandName={brandName} tagline={brandTagline} light />

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-500/60 hover:bg-blue-600/15 hover:text-white"
          >
            <Shield className="h-3.5 w-3.5 text-blue-400" />
            Admin
          </Link>
        </nav>

        <div className="hidden md:block">
          <Button
            onClick={onConsultClick}
            size="sm"
            className="h-9 rounded-lg bg-blue-600 px-4 text-xs font-semibold hover:bg-blue-500 shadow-md shadow-blue-600/25"
          >
            Konsultasi Gratis
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white md:hidden cursor-pointer"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#070C1A] px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/admin/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 hover:border-blue-500/60 hover:bg-blue-600/15 hover:text-white"
            >
              <Shield className="h-4 w-4 text-blue-400" />
              Admin
            </Link>
            <Button
              onClick={() => {
                setMobileOpen(false);
                onConsultClick();
              }}
              className="mt-2 w-full"
            >
              Konsultasi Gratis
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
