"use client";

import * as React from "react";
import { Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { DataTable, type Column } from "@/components/admin/DataTable";
import { FormModal } from "@/components/admin/FormModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createAdminPackage,
  deleteAdminPackage,
  fetchAdminPackages,
  updateAdminPackage,
} from "@/lib/api";
import { formatIDR, slugify } from "@/lib/utils";
import type { PricingPackage } from "@/types";

export default function AdminPackagesPage() {
  const [packages, setPackages] = React.useState<PricingPackage[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<PricingPackage | null>(null);
  const [saving, setSaving] = React.useState(false);

  const [name, setName] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [price, setPrice] = React.useState(1000000);
  const [pricePrefix, setPricePrefix] = React.useState("");
  const [renewalText, setRenewalText] = React.useState("");
  const [ctaText, setCtaText] = React.useState("Pilih Paket");
  const [badgeText, setBadgeText] = React.useState("");
  const [isPopular, setIsPopular] = React.useState(false);
  const [sortOrder, setSortOrder] = React.useState(1);
  const [featuresText, setFeaturesText] = React.useState("");

  async function loadPackages() {
    setLoading(true);
    try {
      const res = await fetchAdminPackages();
      setPackages(res.packages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat paket");
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    loadPackages();
  }, []);

  function openCreate() {
    setEditing(null);
    setName("");
    setSlug("");
    setDescription("");
    setPrice(1000000);
    setPricePrefix("");
    setRenewalText("");
    setCtaText("Pilih Paket");
    setBadgeText("");
    setIsPopular(false);
    setSortOrder(packages.length + 1);
    setFeaturesText("Free Domain | .com\nSSL / HTTPS | Gratis\nResponsive Design");
    setModalOpen(true);
  }

  function openEdit(pkg: PricingPackage) {
    setEditing(pkg);
    setName(pkg.name);
    setSlug(pkg.slug);
    setDescription(pkg.description);
    setPrice(pkg.price);
    setPricePrefix(pkg.pricePrefix || "");
    setRenewalText(pkg.renewalText || "");
    setCtaText(pkg.ctaText);
    setBadgeText(pkg.badgeText || "");
    setIsPopular(pkg.isPopular);
    setSortOrder(pkg.sortOrder);
    const lines = (pkg.features || [])
      .map((f) => (f.detail ? `${f.label} | ${f.detail}` : f.label))
      .join("\n");
    setFeaturesText(lines);
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const features = featuresText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [label, detail] = line.split("|").map((s) => s.trim());
        return detail ? { label, detail } : { label };
      });

    const payload = {
      name,
      slug: slug || slugify(name),
      description,
      price: Number(price),
      pricePrefix: pricePrefix || null,
      renewalPrice: null,
      renewalText: renewalText || null,
      isPopular,
      badgeText: badgeText || null,
      ctaText: ctaText || "Pilih Paket",
      features,
      sortOrder: Number(sortOrder),
      isActive: true,
    };

    try {
      if (editing) {
        await updateAdminPackage(editing.id, payload);
      } else {
        await createAdminPackage(payload);
      }
      setModalOpen(false);
      await loadPackages();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan paket");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus paket harga ini?")) return;
    try {
      await deleteAdminPackage(id);
      await loadPackages();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus paket");
    }
  }

  const columns: Column<PricingPackage>[] = [
    {
      key: "name",
      header: "Paket",
      render: (row) => (
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900">{row.name}</span>
            {row.isPopular && <Badge variant="default">Populer</Badge>}
          </div>
          <p className="text-xs text-slate-500">{row.description}</p>
        </div>
      ),
    },
    {
      key: "price",
      header: "Harga",
      render: (row) => (
        <div>
          <p className="font-bold text-slate-900">
            {row.pricePrefix ? `${row.pricePrefix} ` : ""}
            {formatIDR(row.price)}
          </p>
          {row.renewalText && (
            <p className="text-xs text-slate-400">{row.renewalText}</p>
          )}
        </div>
      ),
    },
    {
      key: "features",
      header: "Fitur",
      render: (row) => (
        <span className="text-xs text-slate-600">
          {row.features?.length || 0} fitur
        </span>
      ),
    },
    {
      key: "actions",
      header: "Aksi",
      className: "text-right",
      render: (row) => (
        <div className="inline-flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => openEdit(row)}>
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleDelete(row.id)}
            className="text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Paket Harga Website
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Kelola daftar paket harga yang tampil pada Landing Page SYDY.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Tambah Paket
        </Button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Memuat paket...</p>
      ) : (
        <DataTable columns={columns} data={packages} rowKey={(r) => r.id} />
      )}

      <FormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title={editing ? "Edit Paket Harga" : "Tambah Paket Baru"}
        description="Masukkan detail paket harga. Pisahkan label dan sub-detail fitur dengan tanda | per baris."
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Nama Paket</Label>
              <Input
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (!editing) setSlug(slugify(e.target.value));
                }}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Slug</Label>
              <Input
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Deskripsi Singkat</Label>
            <Input
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Prefix Harga (Opsional)</Label>
              <Input
                placeholder="Mulai"
                value={pricePrefix}
                onChange={(e) => setPricePrefix(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Harga (IDR)</Label>
              <Input
                type="number"
                required
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Urutan</Label>
              <Input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Teks Perpanjangan</Label>
              <Input
                placeholder="Perpanjangan tahun berikutnya Rp 700.000"
                value={renewalText}
                onChange={(e) => setRenewalText(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Teks Tombol CTA</Label>
              <Input
                value={ctaText}
                onChange={(e) => setCtaText(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 items-center">
            <div className="space-y-1.5">
              <Label>Badge Populer (Opsional)</Label>
              <Input
                placeholder="PALING POPULER"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
              />
            </div>
            <label className="flex items-center gap-2 pt-5 text-sm font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isPopular}
                onChange={(e) => setIsPopular(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              Tandai sebagai kartu Dark / Populer
            </label>
          </div>

          <div className="space-y-1.5">
            <Label>Daftar Fitur (1 baris per fitur, format: Label | Detail)</Label>
            <Textarea
              rows={5}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setModalOpen(false)}
            >
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Simpan Paket
            </Button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
