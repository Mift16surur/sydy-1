"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  DEFAULT_LANDING_DATA,
  fetchAdminSettings,
  updateAdminSettings,
} from "@/lib/api";
import type { SiteSetting } from "@/types";

export default function AdminSettingsPage() {
  const [form, setForm] = React.useState<SiteSetting>(
    DEFAULT_LANDING_DATA.settings
  );
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetchAdminSettings()
      .then((res) => {
        if (res.settings) setForm(res.settings);
      })
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Gagal memuat pengaturan")
      )
      .finally(() => setLoading(false));
  }, []);

  function updateField<K extends keyof SiteSetting>(
    key: K,
    value: SiteSetting[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const { id: _id, ...payload } = form;
      void _id;
      const res = await updateAdminSettings(payload);
      if (res.settings) setForm(res.settings);
      setSaved(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gagal menyimpan pengaturan"
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="text-sm text-slate-500">Memuat pengaturan situs...</p>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Pengaturan Konten Situs
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Edit teks Hero, Stats, Tentang Kami, Banner Promo, dan informasi
            Kontak.
          </p>
        </div>
        <Button type="submit" disabled={saving}>
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Menyimpan...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Simpan Perubahan
            </>
          )}
        </Button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <CheckCircle2 className="h-4 w-4" />
          Pengaturan berhasil disimpan!
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Hero & Brand */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Brand & Hero Section</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Nama Brand</Label>
            <Input
              value={form.brandName}
              onChange={(e) => updateField("brandName", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Tagline Brand</Label>
            <Input
              value={form.brandTagline}
              onChange={(e) => updateField("brandTagline", e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Hero Badge</Label>
            <Input
              value={form.heroBadge}
              onChange={(e) => updateField("heroBadge", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Judul Hero (Awal)</Label>
            <Input
              value={form.heroTitlePrefix}
              onChange={(e) => updateField("heroTitlePrefix", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Judul Hero (Highlight Biru)</Label>
            <Input
              value={form.heroTitleHighlight}
              onChange={(e) =>
                updateField("heroTitleHighlight", e.target.value)
              }
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Judul Hero (Akhir)</Label>
            <Input
              value={form.heroTitleSuffix}
              onChange={(e) => updateField("heroTitleSuffix", e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Subjudul Hero</Label>
            <Textarea
              value={form.heroSubtitle}
              onChange={(e) => updateField("heroSubtitle", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Stats Bar (3 Kolom)</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Angka 1</Label>
            <Input
              value={form.statsProjects}
              onChange={(e) => updateField("statsProjects", e.target.value)}
            />
            <Input
              value={form.statsProjectsLabel}
              onChange={(e) =>
                updateField("statsProjectsLabel", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Angka 2</Label>
            <Input
              value={form.statsExperience}
              onChange={(e) => updateField("statsExperience", e.target.value)}
            />
            <Input
              value={form.statsExperienceLabel}
              onChange={(e) =>
                updateField("statsExperienceLabel", e.target.value)
              }
            />
          </div>
          <div className="space-y-2">
            <Label>Angka 3</Label>
            <Input
              value={form.statsSatisfaction}
              onChange={(e) => updateField("statsSatisfaction", e.target.value)}
            />
            <Input
              value={form.statsSatisfactionLabel}
              onChange={(e) =>
                updateField("statsSatisfactionLabel", e.target.value)
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* About & Promo */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Tentang Kami & Banner Promo</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Judul Tentang Kami</Label>
            <Input
              value={form.aboutTitle}
              onChange={(e) => updateField("aboutTitle", e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Paragraf 1</Label>
            <Textarea
              value={form.aboutParagraph1}
              onChange={(e) => updateField("aboutParagraph1", e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Paragraf 2</Label>
            <Textarea
              value={form.aboutParagraph2}
              onChange={(e) => updateField("aboutParagraph2", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Judul Banner Promo</Label>
            <Input
              value={form.promoTitle}
              onChange={(e) => updateField("promoTitle", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Harga Promo (IDR)</Label>
            <Input
              type="number"
              value={form.promoPrice}
              onChange={(e) =>
                updateField("promoPrice", Number(e.target.value))
              }
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Deskripsi Promo</Label>
            <Textarea
              value={form.promoDescription}
              onChange={(e) => updateField("promoDescription", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Informasi Kontak & Peta</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input
              value={form.contactEmail}
              onChange={(e) => updateField("contactEmail", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>WhatsApp 1</Label>
            <Input
              value={form.contactWhatsapp1}
              onChange={(e) => updateField("contactWhatsapp1", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>WhatsApp 2</Label>
            <Input
              value={form.contactWhatsapp2}
              onChange={(e) => updateField("contactWhatsapp2", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Lokasi Footer</Label>
            <Input
              value={form.footerLocation}
              onChange={(e) => updateField("footerLocation", e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>Alamat Lengkap</Label>
            <Textarea
              value={form.contactAddress}
              onChange={(e) => updateField("contactAddress", e.target.value)}
            />
          </div>
          <div className="space-y-1.5 sm:col-span-2">
            <Label>URL Embed Google Maps</Label>
            <Input
              value={form.contactMapEmbedUrl}
              onChange={(e) =>
                updateField("contactMapEmbedUrl", e.target.value)
              }
            />
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
