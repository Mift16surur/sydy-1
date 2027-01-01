"use client";

import * as React from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitInquiry } from "@/lib/api";

interface InquiryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultPackage?: string;
}

export function InquiryModal({
  open,
  onOpenChange,
  defaultPackage = "",
}: InquiryModalProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [packageName, setPackageName] = React.useState(defaultPackage);
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    setPackageName(defaultPackage);
  }, [defaultPackage]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await submitInquiry({
        name,
        email,
        phone,
        company: company || undefined,
        packageName: packageName || undefined,
        message,
      });
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal mengirim pesan. Pastikan API server aktif."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleClose(nextOpen: boolean) {
    if (!nextOpen) {
      setTimeout(() => {
        setSubmitted(false);
        setError(null);
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setMessage("");
      }, 200);
    }
    onOpenChange(nextOpen);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={handleClose}
      title="Konsultasi Proyek Gratis"
      description="Ceritakan kebutuhan website atau aplikasi bisnis Anda. Tim SYDY akan menghubungi Anda secepatnya."
    >
      {submitted ? (
        <div className="py-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h4 className="text-base font-bold text-slate-900">
            Pesan Berhasil Dikirim!
          </h4>
          <p className="mt-1.5 text-sm text-slate-500">
            Terima kasih, tim SYDY telah menerima permintaan konsultasi Anda dan
            akan segera menghubungi melalui WhatsApp atau email.
          </p>
          <Button className="mt-5" onClick={() => handleClose(false)}>
            Tutup
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="inq-name">Nama Lengkap *</Label>
              <Input
                id="inq-name"
                required
                placeholder="Budi Santoso"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="inq-phone">No. WhatsApp *</Label>
              <Input
                id="inq-phone"
                required
                placeholder="0812-3456-7890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="inq-email">Email *</Label>
              <Input
                id="inq-email"
                type="email"
                required
                placeholder="nama@bisnis.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="inq-company">Nama Usaha / Instansi</Label>
              <Input
                id="inq-company"
                placeholder="Opsional"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="inq-package">Paket / Layanan Diminati</Label>
            <Input
              id="inq-package"
              placeholder="Contoh: Paket Medium / Larizo POS / Custom"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="inq-message">Detail Kebutuhan *</Label>
            <Textarea
              id="inq-message"
              required
              rows={3}
              placeholder="Ceritakan singkat mengenai bisnis dan fitur website/aplikasi yang Anda inginkan..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Mengirim...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Kirim Permintaan Konsultasi
              </>
            )}
          </Button>
        </form>
      )}
    </Dialog>
  );
}
