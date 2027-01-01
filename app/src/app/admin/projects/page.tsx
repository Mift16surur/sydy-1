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
  createAdminProject,
  deleteAdminProject,
  fetchAdminProjects,
  updateAdminProject,
} from "@/lib/api";
import { slugify } from "@/lib/utils";
import type { PortfolioProject } from "@/types";

export default function AdminProjectsPage() {
  const [projects, setProjects] = React.useState<PortfolioProject[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<PortfolioProject | null>(null);
  const [saving, setSaving] = React.useState(false);

  const [title, setTitle] = React.useState("");
  const [slug, setSlug] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [shortDescription, setShortDescription] = React.useState("");
  const [fullDescription, setFullDescription] = React.useState("");
  const [clientName, setClientName] = React.useState("");
  const [demoUrl, setDemoUrl] = React.useState("");
  const [demoLabel, setDemoLabel] = React.useState("");
  const [iconName, setIconName] = React.useState("globe");
  const [accentColor, setAccentColor] = React.useState("blue");
  const [isFeatured, setIsFeatured] = React.useState(false);
  const [techStackText, setTechStackText] = React.useState("");
  const [highlightsText, setHighlightsText] = React.useState("");
  const [sortOrder, setSortOrder] = React.useState(1);

  async function loadProjects() {
    setLoading(true);
    try {
      const res = await fetchAdminProjects();
      setProjects(res.projects);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat proyek");
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    loadProjects();
  }, []);

  function openCreate() {
    setEditing(null);
    setTitle("");
    setSlug("");
    setCategory("Retail");
    setShortDescription("");
    setFullDescription("");
    setClientName("");
    setDemoUrl("");
    setDemoLabel("");
    setIconName("globe");
    setAccentColor("blue");
    setIsFeatured(false);
    setTechStackText("Next.js, TypeScript, Hono, PostgreSQL");
    setHighlightsText("");
    setSortOrder(projects.length + 1);
    setModalOpen(true);
  }

  function openEdit(proj: PortfolioProject) {
    setEditing(proj);
    setTitle(proj.title);
    setSlug(proj.slug);
    setCategory(proj.category);
    setShortDescription(proj.shortDescription);
    setFullDescription(proj.fullDescription);
    setClientName(proj.clientName || "");
    setDemoUrl(proj.demoUrl || "");
    setDemoLabel(proj.demoLabel || "");
    setIconName(proj.iconName);
    setAccentColor(proj.accentColor);
    setIsFeatured(proj.isFeatured);
    setTechStackText((proj.techStack || []).join(", "));
    setHighlightsText((proj.highlights || []).join("\n"));
    setSortOrder(proj.sortOrder);
    setModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      title,
      slug: slug || slugify(title),
      category,
      shortDescription,
      fullDescription,
      clientName: clientName || null,
      demoUrl: demoUrl || null,
      demoLabel: demoLabel || null,
      iconName,
      accentColor,
      isFeatured,
      techStack: techStackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      imageUrl: null,
      sortOrder: Number(sortOrder),
      isPublished: true,
    };

    try {
      if (editing) {
        await updateAdminProject(editing.id, payload);
      } else {
        await createAdminProject(payload);
      }
      setModalOpen(false);
      await loadProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menyimpan proyek");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus proyek portofolio ini?")) return;
    try {
      await deleteAdminProject(id);
      await loadProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus proyek");
    }
  }

  const columns: Column<PortfolioProject>[] = [
    {
      key: "title",
      header: "Proyek",
      render: (row) => (
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900">{row.title}</span>
            {row.isFeatured && <Badge variant="default">Unggulan</Badge>}
          </div>
          <p className="line-clamp-1 text-xs text-slate-500">
            {row.shortDescription}
          </p>
        </div>
      ),
    },
    {
      key: "category",
      header: "Kategori",
      render: (row) => <Badge variant="secondary">{row.category}</Badge>,
    },
    {
      key: "demo",
      header: "Demo",
      render: (row) => (
        <span className="text-xs text-slate-500">{row.demoLabel || "—"}</span>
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
            Portofolio Proyek
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tambah, edit, dan kelola daftar produk & proyek yang tampil di
            halaman utama.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Tambah Proyek
        </Button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-500">Memuat portofolio...</p>
      ) : (
        <DataTable columns={columns} data={projects} rowKey={(r) => r.id} />
      )}

      <FormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title={editing ? "Edit Proyek" : "Tambah Proyek Baru"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Judul Proyek</Label>
              <Input
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!editing) setSlug(slugify(e.target.value));
                }}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Slug URL</Label>
              <Input
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Kategori</Label>
              <Input
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Nama Klien</Label>
              <Input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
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

          <div className="space-y-1.5">
            <Label>Deskripsi Singkat (Kartu Landing)</Label>
            <Textarea
              required
              rows={2}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Deskripsi Lengkap (Halaman Detail)</Label>
            <Textarea
              required
              rows={3}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>URL Demo</Label>
              <Input
                placeholder="https://demo.sydy.id"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Label Demo</Label>
              <Input
                placeholder="demo.sydy.id"
                value={demoLabel}
                onChange={(e) => setDemoLabel(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 items-center">
            <div className="space-y-1.5">
              <Label>Ikon</Label>
              <select
                value={iconName}
                onChange={(e) => setIconName(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
              >
                <option value="shopping-cart">Shopping Cart</option>
                <option value="flask">Flask (Farmasi)</option>
                <option value="heart-pulse">Heart Pulse (Klinik)</option>
                <option value="building">Building (Korporat)</option>
                <option value="graduation-cap">Graduation (Sekolah)</option>
                <option value="users">Users (Antrean)</option>
                <option value="globe">Globe (Umum)</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label>Warna Aksen</Label>
              <select
                value={accentColor}
                onChange={(e) => setAccentColor(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
              >
                <option value="blue">Blue</option>
                <option value="emerald">Emerald</option>
                <option value="rose">Rose</option>
                <option value="violet">Violet</option>
                <option value="amber">Amber</option>
                <option value="cyan">Cyan</option>
              </select>
            </div>
            <label className="flex items-center gap-2 pt-5 text-sm font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600"
              />
              Badge Unggulan
            </label>
          </div>

          <div className="space-y-1.5">
            <Label>Tech Stack (pisahkan dengan koma)</Label>
            <Input
              value={techStackText}
              onChange={(e) => setTechStackText(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Fitur Utama (1 baris per poin)</Label>
            <Textarea
              rows={3}
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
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
              Simpan Proyek
            </Button>
          </div>
        </form>
      </FormModal>
    </div>
  );
}
