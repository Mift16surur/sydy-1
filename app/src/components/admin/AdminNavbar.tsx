"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AlertTriangle, ExternalLink, LogOut, UserCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { clearAdminSession, getAdminUser } from "@/lib/auth";

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  "/admin": {
    title: "Dashboard",
    subtitle: "Ringkasan statistik & aktivitas terbaru",
  },
  "/admin/settings": {
    title: "Pengaturan Situs",
    subtitle: "Kelola konten Hero, Stats, Tentang, Promo & Kontak",
  },
  "/admin/packages": {
    title: "Paket Harga",
    subtitle: "Kelola daftar paket layanan website",
  },
  "/admin/projects": {
    title: "Portofolio Proyek",
    subtitle: "Kelola produk dan proyek unggulan",
  },
  "/admin/inquiries": {
    title: "Pesan Masuk",
    subtitle: "Daftar konsultasi dan pesan dari klien",
  },
};

export function AdminNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const user = getAdminUser();
  const [logoutDialogOpen, setLogoutDialogOpen] = React.useState(false);

  const current =
    pageTitles[pathname] ||
    Object.entries(pageTitles).find(
      ([key]) => key !== "/admin" && pathname.startsWith(key)
    )?.[1] || {
      title: "Admin CMS",
      subtitle: "Panel pengelolaan website SYDY",
    };

  function confirmLogout() {
    clearAdminSession();
    setLogoutDialogOpen(false);
    router.replace("/admin/login");
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200/80 bg-white/95 px-6 backdrop-blur-md lg:px-8">
      <div className="min-w-0">
        <h2 className="truncate text-base font-bold text-slate-900">
          {current.title}
        </h2>
        <p className="hidden truncate text-xs text-slate-500 sm:block">
          {current.subtitle}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/"
          target="_blank"
          className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:inline-flex"
        >
          <span>Lihat Website</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <div className="hidden h-6 w-px bg-slate-200 sm:block" />

        <div className="hidden items-center gap-2.5 md:flex">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <UserCircle2 className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-slate-900">
              {user?.name || "Admin SYDY"}
            </p>
            <p className="text-[11px] text-slate-500">
              {user?.email || "admin@sydy.id"}
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setLogoutDialogOpen(true)}
          className="h-9 rounded-lg border-red-200 bg-red-50/70 px-3 text-xs font-semibold text-red-600 hover:border-red-300 hover:bg-red-100 hover:text-red-700"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Logout</span>
        </Button>
      </div>
    </header>

      <Dialog
        open={logoutDialogOpen}
        onOpenChange={setLogoutDialogOpen}
        className="max-w-sm"
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-lg font-bold text-slate-900">
            Konfirmasi Logout
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Apakah Anda yakin ingin keluar dari Dashboard Admin SYDY? Anda harus
            login kembali untuk mengakses panel ini.
          </p>
          <div className="mt-6 flex w-full gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setLogoutDialogOpen(false)}
              className="flex-1"
            >
              Batal
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={confirmLogout}
              className="flex-1"
            >
              <LogOut className="h-4 w-4" />
              Ya, Logout
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}
