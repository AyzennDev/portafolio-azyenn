"use client";

import { Braces, Database, Headphones, Sparkles, Workflow } from "lucide-react";

import {
  languages,
  stack,
  stackCategories,
  type StackCategory,
} from "@/content/data";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const categoryIcons: Record<string, typeof Braces> = {
  desarrollo: Braces,
  backend: Database,
  sistemas: Workflow,
  herramientas: Headphones,
};

const softSkills = [
  "Trabajo en equipo",
  "Resolución de problemas",
  "Comunicación efectiva",
  "Pensamiento analítico",
  "Proactividad",
  "Negociación e influencia",
];

function StackPanel({ category }: { category: StackCategory }) {
  const Icon = categoryIcons[category.id] ?? Braces;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600">
          <Icon className="size-5" />
        </span>
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold text-slate-900">
            {category.label}
          </h3>
          <p className="text-sm leading-relaxed text-slate-500">
            {category.description}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {stack[category.id]?.map((tech) => (
          <div
            key={tech.name}
            className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs transition-all duration-200 hover:border-indigo-200 hover:shadow-sm"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-slate-900">
                {tech.name}
              </span>
              <span className="font-mono text-[10px] tracking-tight text-slate-500">
                {tech.detail}
              </span>
            </div>
            <span className="size-1.5 shrink-0 rounded-full bg-slate-300 transition-colors group-hover:bg-indigo-500" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Stack() {
  return (
    <section
      id="stack"
      className="relative scroll-mt-24 overflow-hidden border-y border-slate-200 bg-slate-50/80 py-20 md:py-28"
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
            description="Las bases técnicas con las que trabajo día a día, complementadas con formación activa en el ecosistema full-stack."
          >
            <Badge
              variant="outline"
              className="hidden shrink-0 gap-1.5 bg-white font-mono text-[11px] md:inline-flex"
            >
              <Sparkles className="size-3 text-indigo-500" />
              Aprendizaje continuo
            </Badge>
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.08} className="mt-9">
          <Tabs defaultValue="desarrollo" className="gap-8">
            <TabsList className="w-full justify-start overflow-x-auto sm:w-fit">
              {stackCategories.map((category) => {
                const Icon = categoryIcons[category.id] ?? Braces;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex-none gap-1.5 px-3"
                  >
                    <Icon className="size-3.5" />
                    {category.label}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {stackCategories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <StackPanel category={category} />
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        <Reveal delay={0.12} className="mt-8">
          <div className="grid gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-xs md:grid-cols-[1.4fr_0.6fr] md:p-7">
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
            <div className="flex flex-col gap-3 md:border-l md:border-slate-100 md:pl-6">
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
