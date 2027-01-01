import { Code2, Headphones, Smartphone, Zap } from "lucide-react";
import type { SiteSetting } from "@/types";

interface AboutSectionProps {
  settings: SiteSetting;
}

const pillars = [
  {
    icon: Code2,
    title: "Kode Bersih & Terstruktur",
    description:
      "Dibangun dengan teknologi modern dan praktik terbaik, sehingga mudah dikembangkan di masa depan.",
  },
  {
    icon: Smartphone,
    title: "Desain Modern & Responsif",
    description:
      "Tampilan elegan yang optimal di desktop, tablet, maupun smartphone.",
  },
  {
    icon: Zap,
    title: "Cepat & SEO Friendly",
    description:
      "Performa tinggi dan struktur yang ramah mesin pencari agar bisnis Anda mudah ditemukan.",
  },
  {
    icon: Headphones,
    title: "Dukungan Berkelanjutan",
    description:
      "Kami mendampingi Anda setelah website online, mulai dari maintenance hingga pengembangan fitur.",
  },
];

export function AboutSection({ settings }: AboutSectionProps) {
  return (
    <section id="tentang" className="bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-xs font-bold tracking-[0.18em] text-blue-600 uppercase">
            {settings.aboutEyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-[34px]">
            {settings.aboutTitle}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            {settings.aboutParagraph1}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            {settings.aboutParagraph2}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-600/25">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
