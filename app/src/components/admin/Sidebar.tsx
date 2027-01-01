"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  Code2,
  Inbox,
  LayoutDashboard,
  Package,
  Settings,
} from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/settings", label: "Pengaturan Situs", icon: Settings },
  { href: "/admin/packages", label: "Paket Harga", icon: Package },
  { href: "/admin/projects", label: "Portofolio Proyek", icon: Briefcase },
  { href: "/admin/inquiries", label: "Pesan Masuk", icon: Inbox },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-slate-800 bg-[#070C1A] text-slate-300">
      <div className="flex h-16 items-center border-b border-white/10 px-5">
        <Logo brandName="SYDY" tagline="ADMIN CMS" light />
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Pojok kiri bawah: Tentang Pembuat / Developer */}
      <div className="border-t border-white/10 p-4">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
              <Code2 className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-wider text-blue-400 uppercase">
                Developer
              </p>
              <p className="truncate text-xs font-bold text-white">
                SYDY Solutions Team
              </p>
            </div>
          </div>
          <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
            Dibangun dengan Next.js, Hono, Prisma & Cloudflare untuk performa
            modern dan cepat.
          </p>
          <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-slate-500">
            <span>SYDY CMS v1.0</span>
            <span>© {new Date().getFullYear()} SYDY</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
