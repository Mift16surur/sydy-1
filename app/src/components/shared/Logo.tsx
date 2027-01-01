import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  brandName?: string;
  tagline?: string;
  light?: boolean;
  className?: string;
}

export function Logo({
  brandName = "SYDY",
  tagline = "SOLUTIONS",
  light = true,
  className,
}: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-md shadow-blue-600/30 transition-transform group-hover:scale-105">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M9 11.25C9 9.73 10.23 8.5 11.75 8.5H20.25C21.77 8.5 23 9.73 23 11.25V12.25C23 13.77 21.77 15 20.25 15H11.75C10.23 15 9 16.23 9 17.75V20.75C9 22.27 10.23 23.5 11.75 23.5H20.25C21.77 23.5 23 22.27 23 20.75"
            stroke="white"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="22" cy="11.5" r="1.7" fill="#BFDBFE" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-base font-extrabold tracking-tight",
            light ? "text-white" : "text-slate-900"
          )}
        >
          {brandName}
        </span>
        <span
          className={cn(
            "mt-0.5 text-[9px] font-bold tracking-[0.2em] uppercase",
            light ? "text-blue-400" : "text-blue-600"
          )}
        >
          {tagline}
        </span>
      </span>
    </Link>
  );
}
