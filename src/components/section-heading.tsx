import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  children,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.18em] text-indigo-600 uppercase">
        <span className="size-1.5 rounded-full bg-indigo-500" />
        {eyebrow}
      </span>
      <div
        className={cn(
          "flex w-full flex-col gap-4",
          children && "md:flex-row md:items-end md:justify-between",
        )}
      >
        <div
          className={cn(
            "flex flex-col gap-3",
            align === "center" && "items-center",
          )}
        >
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-900 text-balance sm:text-4xl">
            {title}
          </h2>
          {description ? (
            <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-base">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </div>
  );
}
