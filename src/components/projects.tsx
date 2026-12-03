"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Star,
} from "lucide-react";

import { GithubIcon } from "@/components/icons";
import {
  filters,
  projects,
  type Accent,
  type Filter,
  type Project,
} from "@/content/data";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const accentStyles: Record<
  Accent,
  { cover: string; icon: string; glow: string; dot: string }
> = {
  indigo: {
    cover: "from-indigo-500/15 via-indigo-50/50 to-white",
    icon: "border-indigo-100 bg-white text-indigo-600",
    glow: "bg-indigo-400/20",
    dot: "bg-indigo-500",
  },
  sky: {
    cover: "from-sky-500/15 via-sky-50/50 to-white",
    icon: "border-sky-100 bg-white text-sky-600",
    glow: "bg-sky-400/20",
    dot: "bg-sky-500",
  },
  emerald: {
    cover: "from-emerald-500/15 via-emerald-50/50 to-white",
    icon: "border-emerald-100 bg-white text-emerald-600",
    glow: "bg-emerald-400/20",
    dot: "bg-emerald-500",
  },
  violet: {
    cover: "from-violet-500/15 via-violet-50/50 to-white",
    icon: "border-violet-100 bg-white text-violet-600",
    glow: "bg-violet-400/20",
    dot: "bg-violet-500",
  },
  amber: {
    cover: "from-amber-500/15 via-amber-50/50 to-white",
    icon: "border-amber-100 bg-white text-amber-600",
    glow: "bg-amber-400/20",
    dot: "bg-amber-500",
  },
  rose: {
    cover: "from-rose-500/15 via-rose-50/50 to-white",
    icon: "border-rose-100 bg-white text-rose-600",
    glow: "bg-rose-400/20",
    dot: "bg-rose-500",
  },
};

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}) {
  const accent = accentStyles[project.accent];
  const Icon = project.icon;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5"
    >
      <div
        className={cn(
          "relative h-40 overflow-hidden border-b border-slate-200/70 bg-gradient-to-br",
          accent.cover,
        )}
      >
        <div className="bg-dots absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div
          className={cn(
            "absolute -top-10 -right-10 size-40 rounded-full blur-2xl",
            accent.glow,
          )}
        />
        <div className="relative flex h-full flex-col justify-between p-5">
          <div className="flex items-start justify-between gap-3">
            <span className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
              {String(index + 1).padStart(2, "0")} / {project.year}
            </span>
            <Badge variant="mono" className="border-white/70 bg-white/80 backdrop-blur">
              {project.category}
            </Badge>
          </div>
          <div className="flex items-end justify-between gap-3">
            <span
              className={cn(
                "flex size-12 items-center justify-center rounded-xl border shadow-sm",
                accent.icon,
              )}
            >
              <Icon className="size-6" />
            </span>
            {project.featured ? (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wide text-slate-500">
                <Star className="size-3 fill-amber-400 text-amber-400" />
                Destacado
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-1.5">
          <h3 className="flex items-center justify-between gap-3 text-lg font-semibold tracking-tight text-slate-900">
            {project.name}
            <ArrowUpRight className="size-4 shrink-0 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500" />
          </h3>
          <p className="text-sm leading-relaxed text-slate-500">
            {project.tagline}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-center">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold tracking-tight text-slate-900">
                {metric.value}
              </span>
              <span className="text-[10px] leading-tight text-slate-500">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="mono">
              {tech}
            </Badge>
          ))}
          {project.stack.length > 4 ? (
            <Badge variant="monoAccent">+{project.stack.length - 4}</Badge>
          ) : null}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onOpen(project)}
            className="group/button"
          >
            Ver detalles
            <ArrowUpRight className="transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
          </Button>
          <span className="font-mono text-[11px] text-slate-500">
            {project.role}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    filter === "Todos"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="proyectos" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="// proyectos"
            title="Proyectos y experiencia práctica"
            description="Una selección de proyectos académicos, de práctica profesional y personales donde he aplicado desarrollo de software, bases de datos y soporte técnico."
          >
            <Badge
              variant="outline"
              className="hidden shrink-0 font-mono text-[11px] md:inline-flex"
            >
              {projects.length} proyectos · 2024—2026
            </Badge>
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.08} className="mt-9">
          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-1"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={cn(
                  "h-9 rounded-lg px-3.5 text-sm font-medium whitespace-nowrap transition-all",
                  filter === item
                    ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                    : "text-slate-600 hover:text-slate-900",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-7 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={setSelected}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        {selected ? (
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="monoAccent">{selected.category}</Badge>
                <span className="font-mono text-[11px] text-slate-500">
                  {selected.year} · {selected.role}
                </span>
              </div>
              <DialogTitle className="mt-1 text-2xl">
                {selected.name}
              </DialogTitle>
              <DialogDescription>{selected.tagline}</DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-center">
              {selected.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-1">
                  <span className="text-base font-semibold tracking-tight text-slate-900">
                    {metric.value}
                  </span>
                  <span className="text-[10px] leading-tight text-slate-500">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <h4 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                Resumen
              </h4>
              <p className="text-sm leading-relaxed text-slate-600">
                {selected.description}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h4 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                Aspectos destacados
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {selected.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="size-3" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5">
              <h4 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                Stack técnico
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <Badge key={tech} variant="mono">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <DialogFooter className="border-t border-slate-100 pt-5">
              {selected.links?.repo ? (
                <Button asChild variant="outline">
                  <a
                    href={selected.links.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GithubIcon />
                    Repositorio
                  </a>
                </Button>
              ) : null}
              {selected.links?.demo ? (
                <Button asChild>
                  <a
                    href={selected.links.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink />
                    Ver demo
                  </a>
                </Button>
              ) : (
                <Badge variant="mono" className="self-center px-3 py-1.5">
                  Sin demo pública
                </Badge>
              )}
            </DialogFooter>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
