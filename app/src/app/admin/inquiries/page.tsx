"use client";

import * as React from "react";
import { Trash2 } from "lucide-react";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  deleteAdminInquiry,
  fetchAdminInquiries,
  updateAdminInquiry,
} from "@/lib/api";
import type { Inquiry } from "@/types";

const statuses: Inquiry["status"][] = [
  "NEW",
  "CONTACTED",
  "IN_PROGRESS",
  "CLOSED",
];

function getStatusVariant(status: Inquiry["status"]) {
  switch (status) {
    case "NEW":
      return "warning";
    case "CONTACTED":
      return "blueSoft";
    case "IN_PROGRESS":
      return "default";
    case "CLOSED":
      return "success";
  }
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = React.useState<Inquiry[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  async function loadInquiries() {
    setLoading(true);
    try {
      const res = await fetchAdminInquiries();
      setInquiries(res.inquiries);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat pesan masuk");
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    loadInquiries();
  }, []);

  async function handleStatusChange(id: string, status: Inquiry["status"]) {
    try {
      await updateAdminInquiry(id, { status });
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengubah status");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus pesan konsultasi ini?")) return;
    try {
      await deleteAdminInquiry(id);
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus pesan");
    }
  }

  const columns: Column<Inquiry>[] = [
    {
      key: "client",
      header: "Klien",
      render: (row) => (
        <div>
          <p className="font-bold text-slate-900">{row.name}</p>
          <p className="text-xs text-slate-500">
            {row.email} • {row.phone}
          </p>
          {row.company && (
            <p className="text-[11px] text-slate-400">{row.company}</p>
          )}
        </div>
      ),
    },
    {
      key: "package",
      header: "Paket / Pesan",
      render: (row) => (
        <div className="max-w-md">
          {row.packageName && (
            <Badge variant="blueSoft" className="mb-1">
              {row.packageName}
            </Badge>
          )}
          <p className="text-xs leading-relaxed text-slate-600">
            {row.message}
          </p>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (row) => (
        <div className="flex items-center gap-2">
          <Badge variant={getStatusVariant(row.status)}>{row.status}</Badge>
          <select
            value={row.status}
            onChange={(e) =>
              handleStatusChange(row.id, e.target.value as Inquiry["status"])
            }
            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      ),
    },
    {
      key: "date",
      header: "Tanggal",
      render: (row) => (
        <span className="text-xs text-slate-500">
          {new Date(row.createdAt).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      className: "text-right",
      render: (row) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleDelete(row.id)}
          className="text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Pesan Masuk & Konsultasi
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Daftar permintaan konsultasi yang dikirim calon klien melalui website.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Memuat pesan masuk...</p>
      ) : (
        <DataTable
          columns={columns}
          data={inquiries}
          rowKey={(r) => r.id}
          emptyMessage="Belum ada pesan konsultasi masuk."
        />
      )}
    </div>
  );
}
