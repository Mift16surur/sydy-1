"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Inbox,
  MailWarning,
  Package,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fetchAdminSummary } from "@/lib/api";
import type { DashboardSummary } from "@/types";

export default function AdminDashboardPage() {
  const [summary, setSummary] = React.useState<DashboardSummary | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetchAdminSummary()
      .then(setSummary)
      .catch((err) =>
        setError(
          err instanceof Error ? err.message : "Gagal memuat ringkasan dashboard"
        )
      );
  }, []);

  const cards = [
    {
      title: "Total Proyek",
      value: summary?.stats.totalProjects ?? "—",
      icon: Briefcase,
      href: "/admin/projects",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Paket Harga",
      value: summary?.stats.totalPackages ?? "—",
      icon: Package,
      href: "/admin/packages",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "Total Pesan Masuk",
      value: summary?.stats.totalInquiries ?? "—",
      icon: Inbox,
      href: "/admin/inquiries",
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Pesan Baru (Belum Dibaca)",
      value: summary?.stats.newInquiries ?? "—",
      icon: MailWarning,
      href: "/admin/inquiries",
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Ringkasan Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Pantau statistik konten website dan pesan konsultasi klien SYDY.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.title} href={item.href}>
              <Card className="transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
                <CardContent className="flex items-center justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {item.title}
                    </p>
                    <p className="mt-2 text-3xl font-extrabold text-slate-900">
                      {item.value}
                    </p>
                  </div>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Pesan Konsultasi Terbaru</CardTitle>
          <Link
            href="/admin/inquiries"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            Lihat Semua
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </CardHeader>
        <CardContent>
          {!summary || summary.recentInquiries.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-400">
              Belum ada pesan masuk.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {summary.recentInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {inq.name}{" "}
                      {inq.packageName && (
                        <span className="ml-1 text-xs font-normal text-blue-600">
                          • {inq.packageName}
                        </span>
                      )}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                      {inq.message}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant={inq.status === "NEW" ? "warning" : "secondary"}
                    >
                      {inq.status}
                    </Badge>
                    <span className="text-xs text-slate-400">
                      {new Date(inq.createdAt).toLocaleDateString("id-ID")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
