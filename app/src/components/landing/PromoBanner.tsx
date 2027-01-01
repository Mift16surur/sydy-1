"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatIDR } from "@/lib/utils";
import type { SiteSetting } from "@/types";

interface PromoBannerProps {
  settings: SiteSetting;
  onPromoClick: (packageName: string) => void;
}

export function PromoBanner({ settings, onPromoClick }: PromoBannerProps) {
  if (!settings.promoActive) return null;

  return (
    <section className="bg-white pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-blue-600 to-indigo-600 px-6 py-9 shadow-xl shadow-blue-600/20 sm:px-10 lg:flex lg:items-center lg:justify-between lg:px-12 lg:py-10">
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/15 blur-2xl"
          />

          <div className="relative max-w-2xl">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-xs">
              {settings.promoBadge}
            </span>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {settings.promoTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-blue-100">
              {settings.promoDescription}
            </p>
          </div>

          <div className="relative mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:mt-0 lg:flex-col lg:items-end">
            <div className="lg:text-right">
              <p className="text-xs font-medium text-blue-100">
                {settings.promoPriceLabel}
              </p>
              <p className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {formatIDR(settings.promoPrice)}
              </p>
            </div>
            <Button
              variant="white"
              size="lg"
              onClick={() => onPromoClick(settings.promoTitle)}
              className="rounded-xl font-bold text-blue-700 hover:bg-blue-50"
            >
              {settings.promoCtaText}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
