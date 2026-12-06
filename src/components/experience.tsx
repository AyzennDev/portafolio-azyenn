"use client";

import {
  Award,
  Download,
  GraduationCap,
  MapPin,
} from "lucide-react";

import {
  certifications,
  education,
  experience,
  profile,
} from "@/content/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section
      id="experiencia"
      className="scroll-mt-24 py-20 md:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="// trayectoria"
            title="Experiencia y formación"
            description="Un recorrido por mi experiencia en soporte TI, mi formación en Ingeniería en Informática y las credenciales que complementan mi perfil."
          >
            <Badge
              variant="outline"
              className="hidden shrink-0 font-mono text-[11px] md:inline-flex"
            >
              2025 — 2026
            </Badge>
          </SectionHeading>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
          <ol className="relative flex flex-col gap-9">
            <span
              aria-hidden
              className="absolute top-2 bottom-2 left-[6px] w-px bg-slate-200"
            />

            {experience.map((item, index) => (
              <li key={`${item.company}-${item.period}`} className="relative pl-8">
                <span
                  aria-hidden
                  className="absolute top-1 left-0 size-3.5 rounded-full border-2 border-white bg-indigo-500 ring-4 ring-indigo-50"
                />
                <Reveal delay={index * 0.05} y={14}>
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="mono">{item.period}</Badge>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                        <MapPin className="size-3" />
                        {item.mode} · {item.location}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-semibold tracking-tight text-slate-900">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-indigo-600">
                      {item.company}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.summary}
                    </p>
                    <ul className="mt-1 flex flex-col gap-1.5">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                        >
                          <span className="mt-[7px] size-1 shrink-0 rounded-full bg-slate-300" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <Badge key={tech} variant="mono">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={0.05}>
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <GraduationCap className="size-4" />
                  </span>
                  <h3 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                    Formación académica
                  </h3>
                </div>
                <ul className="mt-5 flex flex-col gap-5">
                  {education.map((item) => (
                    <li
                      key={item.title}
                      className="flex flex-col gap-1 border-l border-slate-200 pl-4"
                    >
                      <span className="font-mono text-[10px] tracking-wide text-slate-500">
                        {item.period}
                      </span>
                      <span className="text-sm font-semibold leading-snug text-slate-900">
                        {item.title}
                      </span>
                      <span className="text-xs font-medium text-indigo-600">
                        {item.institution}
                      </span>
                      <span className="text-xs leading-relaxed text-slate-500">
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <Award className="size-4" />
                  </span>
                  <h3 className="font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                    Cursos y certificaciones
                  </h3>
                </div>
                <ul className="mt-5 flex flex-col divide-y divide-slate-100">
                  {certifications.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium leading-snug text-slate-800">
                          {cert.title}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {cert.issuer}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-slate-500">
                        {cert.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-6">
                <h3 className="text-sm font-semibold text-slate-900">
                  ¿Revisando mi perfil?
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Descarga mi CV actualizado con el detalle de mi experiencia y
                  formación.
                </p>
                <Button asChild className="mt-4 w-full">
                  <a href={profile.cv} download>
                    <Download />
                    Descargar CV
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
