import type { SiteSetting } from "@/types";

interface StatsBarProps {
  settings: SiteSetting;
}

export function StatsBar({ settings }: StatsBarProps) {
  const stats = [
    { value: settings.statsProjects, label: settings.statsProjectsLabel },
    { value: settings.statsExperience, label: settings.statsExperienceLabel },
    {
      value: settings.statsSatisfaction,
      label: settings.statsSatisfactionLabel,
    },
  ];

  return (
    <section className="border-y border-white/10 bg-[#0A1124]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-4 text-center sm:py-2"
            >
              <span className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1.5 text-xs font-medium text-slate-400 sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
