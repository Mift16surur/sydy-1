import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  phone: string;
  message?: string;
  label?: string;
  className?: string;
  floating?: boolean;
}

export function WhatsAppButton({
  phone,
  message = "Halo tim SYDY, saya ingin konsultasi mengenai pembuatan website/aplikasi.",
  label = "Chat via WhatsApp Sekarang",
  className,
  floating = false,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(phone, message);

  if (floating) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat via WhatsApp"
        className={cn(
          "fixed bottom-6 right-6 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/35 transition-transform hover:scale-110 hover:bg-emerald-600",
          className
        )}
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 transition-all hover:bg-blue-700",
        className
      )}
    >
      <MessageCircle className="h-4 w-4" />
      {label}
    </a>
  );
}
