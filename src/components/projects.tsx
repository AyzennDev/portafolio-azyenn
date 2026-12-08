"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink, Lightbulb } from "lucide-react";

import { GithubIcon } from "@/components/icons";
import {
  projectFilters,
  projects,
  type Project,
  type ProjectFilter,
} from "@/data/projects";
import { asset } from "@/lib/base-path";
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

function ProjectCard({
  project,
  onOpen,
  featured = false,
}: {
  project: Project;
  onOpen: (project: Project) => void;
  featured?: boolean;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-[#dedfd5] bg-[#fffefa] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c5d0bd] hover:shadow-xl hover:shadow-[#14211e]/[0.08]",
        featured && "md:col-span-2 md:grid md:grid-cols-[1.08fr_0.92fr]",
      )}
    >
      <div
        className={cn(
          "relative aspect-video overflow-hidden border-b border-[#dedfd5] bg-[#e8e8df]",
          featured && "md:aspect-auto md:min-h-[340px] md:border-r md:border-b-0",
        )}
      >
        <Image
          src={asset(project.image)}
          alt={`Vista previa de ${project.title}`}
          fill
          unoptimized
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          <div className="flex flex-wrap gap-1.5">
            <Badge
              variant="outline"
              className="border-white/70 bg-white/90 text-[11px] font-medium backdrop-blur"
            >
              {project.category}
            </Badge>
            {featured ? (
              <Badge className="border-[#d7e7b5] bg-[#e6f4c9] text-[#315d49]">
                Proyecto destacado
              </Badge>
            ) : null}
          </div>
          <span className="rounded-md bg-slate-950/60 px-2 py-1 font-mono text-[10px] text-white backdrop-blur">
            {project.year}
          </span>
        </div>
      </div>

      <div
        className={cn(
          "flex flex-1 flex-col gap-4 p-6",
          featured && "md:justify-center md:p-8 lg:p-10",
        )}
      >
        <div className="flex flex-col gap-1.5">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900">
            {project.title}
          </h3>
          <p className="text-xs font-medium text-slate-600">{project.role}</p>
          <p className="line-clamp-3 text-sm leading-relaxed text-slate-500">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="mono">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-auto flex flex-col gap-2 border-t border-slate-100 pt-4">
          {project.demoUrl || project.repoUrl ? (
            <div
              className={cn(
                "grid gap-2",
                project.demoUrl && project.repoUrl
                  ? "grid-cols-2"
                  : "grid-cols-1",
              )}
            >
              {project.demoUrl ? (
                <Button asChild size="sm">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink />
                    Visitar proyecto
                  </a>
                </Button>
              ) : null}
              {project.repoUrl ? (
                <Button asChild variant="outline" size="sm">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon />
                    Código
                  </a>
                </Button>
              ) : null}
            </div>
          ) : null}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onOpen(project)}
            className="w-full justify-between border border-[#dedfd5] bg-[#f2f1e9] hover:bg-[#eae9df]"
          >
            Ver caso de estudio
            <ArrowUpRight className="text-slate-400" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>("Todos");
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered =
    filter === "Todos"
      ? projects
      : projects.filter((project) => project.category === filter);
  const featuredProject = filtered.find(
    (project) => project.id === "valorant-tournament",
  );
  const remainingProjects = filtered.filter(
    (project) => project.id !== featuredProject?.id,
  );

  return (
    <section id="proyectos" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="// proyectos"
            title="Proyectos seleccionados"
            description="Explora aplicaciones y sistemas en los que trabajé, cómo los construí y qué necesidades buscan resolver."
          >
            <Badge
              variant="outline"
              className="hidden shrink-0 font-mono text-[11px] md:inline-flex"
            >
              {projects.length} proyectos · 2025—2026
            </Badge>
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.08} className="mt-9">
          <div
            role="group"
            aria-label="Filtrar proyectos por categoría"
            className="flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-[#dedfd5] bg-[#eeede5] p-1"
          >
            {projectFilters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={cn(
                  "h-9 rounded-lg px-3.5 text-sm font-medium whitespace-nowrap transition-all",
                  filter === item
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-600 hover:bg-white/70 hover:text-slate-900",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div
          layout
          className={cn(
            "mt-7 grid gap-6 md:grid-cols-2",
            filtered.length === 1 && "md:grid-cols-1",
          )}
        >
          <AnimatePresence mode="popLayout">
            {featuredProject ? (
              <ProjectCard
                key={featuredProject.id}
                project={featuredProject}
                onOpen={setSelected}
                featured
              />
            ) : null}
            {remainingProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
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
                {selected.title}
              </DialogTitle>
              <p className="font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">
                Objetivo del proyecto
              </p>
              <DialogDescription>{selected.description}</DialogDescription>
            </DialogHeader>

            <div className="flex flex-col gap-2">
              <h4 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                Enfoque técnico
              </h4>
              <p className="text-sm leading-relaxed text-slate-600">
                {selected.architecture}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2.5">
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                  Retos del desarrollo
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {selected.challenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                        <Lightbulb className="size-3" />
                      </span>
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <h4 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                  Funcionalidades clave
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {selected.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <Check className="size-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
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

            {selected.repoUrl || selected.demoUrl ? (
              <DialogFooter className="border-t border-slate-100 pt-5">
                {selected.repoUrl ? (
                  <Button asChild variant="outline">
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GithubIcon />
                      Ver código
                    </a>
                  </Button>
                ) : null}
                {selected.demoUrl ? (
                  <Button asChild>
                    <a
                      href={selected.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink />
                      Abrir demo
                    </a>
                  </Button>
                ) : null}
              </DialogFooter>
            ) : null}
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
