"use client";

import * as React from "react";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitInquiry } from "@/lib/api";
import type { SiteSetting } from "@/types";

interface ContactSectionProps {
  settings: SiteSetting;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      await submitInquiry({ name, email, phone, message });
      setSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal mengirim pesan. Pastikan server API aktif."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="kontak" className="bg-slate-50/90 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-blue-600 uppercase">
            KONTAK
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Mari Diskusikan Proyek Anda
          </h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Punya ide atau kebutuhan digital untuk bisnis Anda? Tim kami siap
            membantu, konsultasi gratis tanpa komitmen.
          </p>
        </div>

        {/* Contact Info Cards + Embedded Map */}
        <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-12">
          <div className="flex flex-col justify-between space-y-3.5 lg:col-span-5">
            <div className="space-y-3.5">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Email</p>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="mt-0.5 block text-xs text-slate-500 hover:text-blue-600"
                  >
                    {settings.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">WhatsApp 1</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {settings.contactWhatsapp1}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">WhatsApp 2</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {settings.contactWhatsapp2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Alamat</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    {settings.contactAddress}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <WhatsAppButton
                phone={settings.contactWhatsapp1}
                label="Chat via WhatsApp Sekarang"
              />
            </div>
          </div>

          <div className="min-h-[340px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs lg:col-span-7">
            <iframe
              title="Lokasi SYDY"
              src={settings.contactMapEmbedUrl}
              className="h-full min-h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Direct Consultation Form */}
        <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-5">
            <h3 className="text-base font-bold text-slate-900">
              Atau Kirim Pesan Langsung
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Isi formulir singkat di bawah ini, tim kami akan segera membalas
              kebutuhan proyek Anda.
            </p>
          </div>

          {success && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              Pesan konsultasi Anda berhasil dikirim! Kami akan segera
              menghubungi Anda.
            </div>
          )}

          {error && (
            <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="contact-name">Nama Lengkap</Label>
              <Input
                id="contact-name"
                required
                placeholder="Nama Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                type="email"
                required
                placeholder="email@bisnis.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-phone">No. WhatsApp</Label>
              <Input
                id="contact-phone"
                required
                placeholder="0812-xxxx-xxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5 sm:col-span-3">
              <Label htmlFor="contact-message">Pesan / Detail Proyek</Label>
              <Textarea
                id="contact-message"
                required
                rows={3}
                placeholder="Ceritakan kebutuhan website atau aplikasi Anda..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <div className="sm:col-span-3 flex justify-end">
              <Button type="submit" disabled={loading} className="px-6">
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Mengirim...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Kirim Pesan
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
