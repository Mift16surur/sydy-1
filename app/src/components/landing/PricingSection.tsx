"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatIDR } from "@/lib/utils";
import type { PricingPackage } from "@/types";

interface PricingSectionProps {
  packages: PricingPackage[];
  onSelectPackage: (packageName: string) => void;
}

export function PricingSection({
  packages,
  onSelectPackage,
}: PricingSectionProps) {
  return (
    <section id="paket" className="bg-slate-50/90 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-blue-600 uppercase">
            PAKET WEBSITE
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Harga Transparan, Tanpa Biaya Tersembunyi
          </h2>
          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Pilih paket yang sesuai dengan kebutuhan dan skala bisnis Anda.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-7 lg:grid-cols-3">
          {packages.map((pkg) => {
            const isPopular = pkg.isPopular;
            const features = Array.isArray(pkg.features) ? pkg.features : [];

            return (
              <div
                key={pkg.id}
                className={cn(
                  "relative flex flex-col rounded-2xl p-7 transition-all duration-200 sm:p-8",
                  isPopular
                    ? "bg-[#0B1120] text-white shadow-2xl shadow-slate-900/25 ring-2 ring-blue-500 lg:-my-3"
                    : "border border-slate-200/90 bg-white text-slate-900 shadow-xs hover:shadow-md"
                )}
              >
                {isPopular && pkg.badgeText && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-blue-600 px-4 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-md shadow-blue-600/30">
                      {pkg.badgeText}
                    </span>
                  </div>
                )}

                <div>
                  <h3
                    className={cn(
                      "text-lg font-bold",
                      isPopular ? "text-white" : "text-slate-900"
                    )}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 min-h-[40px] text-xs leading-relaxed",
                      isPopular ? "text-slate-400" : "text-slate-500"
                    )}
                  >
                    {pkg.description}
                  </p>
                </div>

                <div className="mt-6">
                  {pkg.pricePrefix && (
                    <p
                      className={cn(
                        "text-xs font-medium",
                        isPopular ? "text-slate-400" : "text-slate-500"
                      )}
                    >
                      {pkg.pricePrefix}
                    </p>
                  )}
                  <p
                    className={cn(
                      "text-3xl font-extrabold tracking-tight",
                      isPopular ? "text-white" : "text-slate-900"
                    )}
                  >
                    {formatIDR(pkg.price)}
                  </p>
                  {pkg.renewalText && (
                    <p
                      className={cn(
                        "mt-1.5 text-[11px]",
                        isPopular ? "text-slate-400" : "text-slate-500"
                      )}
                    >
                      {pkg.renewalText}
                    </p>
                  )}
                </div>

                <Button
                  variant={isPopular ? "default" : "navy"}
                  onClick={() => onSelectPackage(pkg.name)}
                  className={cn(
                    "mt-6 h-11 w-full rounded-xl text-xs font-semibold",
                    isPopular && "bg-blue-600 hover:bg-blue-500"
                  )}
                >
                  {pkg.ctaText}
                </Button>

                <div
                  className={cn(
                    "my-6 border-t",
                    isPopular ? "border-white/10" : "border-slate-100"
                  )}
                />

                <ul className="space-y-3.5 text-xs">
                  {features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          isPopular ? "text-blue-400" : "text-blue-600"
                        )}
                      />
                      <div>
                        <p
                          className={cn(
                            "font-medium",
                            isPopular ? "text-slate-100" : "text-slate-700"
                          )}
                        >
                          {feat.label}
                        </p>
                        {feat.detail && (
                          <p
                            className={cn(
                              "text-[11px]",
                              isPopular ? "text-slate-400" : "text-slate-400"
                            )}
                          >
                            {feat.detail}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
