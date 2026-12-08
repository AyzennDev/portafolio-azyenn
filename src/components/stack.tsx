"use client";

import { Sparkles } from "lucide-react";

import { languages, softSkills, stackCategories } from "@/content/data";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Stack() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-24 overflow-hidden border-y border-[#e1e2d8] bg-[#efeee6] py-20 md:py-28"
    >
      <div
        aria-hidden
        className="bg-dots pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="// stack"
            title="Tecnologías y herramientas"
            description="Herramientas con las que construyo productos web, modelo datos y automatizo procesos, complementadas con análisis y visualización."
          >
            <Badge
              variant="outline"
              className="hidden shrink-0 gap-1.5 bg-[#fffefa] font-mono text-[11px] md:inline-flex"
            >
              <Sparkles className="size-3 text-primary" />
              Aprendizaje continuo
            </Badge>
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#d4d7cc]">
          {stackCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Reveal
                key={category.id}
                delay={index * 0.06}
                className={cn(
                  "h-full",
                  index === 0 && "md:pr-8",
                  index === 1 && "md:px-8",
                  index === 2 && "md:pl-8",
                )}
              >
                <div className="group flex h-full flex-col gap-5 py-2">
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#d6e0cb] bg-[#e5edd9] text-primary">
                      <Icon className="size-5" />
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-semibold text-slate-900">
                        {category.label}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#dedfd5] bg-white/75 px-2.5 py-1.5 font-mono text-[11px] text-slate-700 transition-colors group-hover:border-[#c5d0bd] group-hover:bg-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <span className="mt-auto border-t border-[#d9dbd1] pt-4 font-mono text-[10px] tracking-wide text-slate-500">
                    {category.items.length} tecnologías
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12} className="mt-6">
          <div className="grid gap-6 rounded-xl border border-[#dedfd5] bg-[#fffefa] p-6 md:grid-cols-[1.4fr_0.6fr] md:p-7">
            <div className="flex flex-col gap-3">
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                Habilidades blandas
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {softSkills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 md:border-l md:border-[#e2e2d9] md:pl-6">
              <h3 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                Idiomas
              </h3>
              <ul className="flex flex-col gap-2">
                {languages.map((language) => (
                  <li
                    key={language.name}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-slate-700">{language.name}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {language.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
