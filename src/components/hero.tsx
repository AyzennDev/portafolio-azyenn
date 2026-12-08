"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  PanelsTopLeft,
  Sparkles,
} from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/content/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const codeLines = [
  { n: "1", content: <span className="text-slate-500">{"// perfil.ts"}</span> },
  {
    n: "2",
    content: (
      <>
        <span className="text-lime-300">const</span>{" "}
        <span className="text-cyan-300">perfil</span>{" "}
        <span className="text-slate-400">=</span>{" "}
        <span className="text-slate-500">{"{"}</span>
      </>
    ),
  },
  {
    n: "3",
    content: (
      <>
        <span className="pl-4 text-slate-300">nombre</span>
        <span className="text-slate-500">:</span>{" "}
        <span className="text-emerald-300">&quot;Sebastián Ponce&quot;</span>
        <span className="text-slate-500">,</span>
      </>
    ),
  },
  {
    n: "4",
    content: (
      <>
        <span className="pl-4 text-slate-300">rol</span>
        <span className="text-slate-500">:</span>{" "}
        <span className="text-emerald-300">&quot;Full-Stack&quot;</span>
        <span className="text-slate-500">,</span>
      </>
    ),
  },
  {
    n: "5",
    content: (
      <>
        <span className="pl-4 text-slate-300">foco</span>
        <span className="text-slate-500">:</span>{" "}
        <span className="text-slate-400">[</span>
        <span className="text-emerald-300">&quot;web&quot;</span>
        <span className="text-slate-500">, </span>
        <span className="text-emerald-300">&quot;datos&quot;</span>
        <span className="text-slate-500">, </span>
        <span className="text-emerald-300">&quot;procesos&quot;</span>
        <span className="text-slate-400">]</span>
        <span className="text-slate-500">,</span>
      </>
    ),
  },
  {
    n: "6",
    content: (
      <>
        <span className="pl-4 text-slate-300">disponible</span>
        <span className="text-slate-500">:</span>{" "}
        <span className="text-lime-300">true</span>
        <span className="text-slate-500">,</span>
      </>
    ),
  },
  {
    n: "7",
    content: <span className="text-slate-500">{"}"}</span>,
  },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const float = (duration: number, delay = 0) =>
    reduceMotion
      ? undefined
      : {
          y: [0, -8, 0],
          transition: {
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <section id="inicio" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-fade-b absolute inset-0" />
        <div className="absolute -top-40 -right-20 h-[460px] w-[460px] rounded-full bg-lime-400/15 blur-3xl" />
        <div className="absolute top-48 -left-32 h-80 w-80 rounded-full bg-emerald-700/8 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-4 pt-16 pb-20 sm:px-6 md:pt-24 md:pb-28 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
        <div className="flex flex-col items-start">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-2"
          >
            <Badge
              variant="outline"
              className="gap-2 rounded-full bg-white/80 px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-xs backdrop-blur"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </Badge>
            <Badge
              variant="mono"
              className="gap-1.5 rounded-full bg-white/70 px-3 py-1.5 backdrop-blur"
            >
              <GraduationCap className="size-3 text-primary" />
              {profile.status}
            </Badge>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-4xl leading-[1.08] font-semibold tracking-tight text-slate-900 text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Ingeniero en Informática{" "}
            <span className="block text-slate-500">&amp;</span>
            <span className="block">
              Desarrollador{" "}
              <span className="relative inline-block text-primary">
                Full-Stack
                <svg
                  aria-hidden
                  viewBox="0 0 220 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-lime-500"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9C48 3 170 2 218 7"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg">
              <a href="#proyectos">
                Explorar proyectos
                <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contacto">
                <Mail />
                Hablemos
              </a>
            </Button>
            <div className="flex items-center gap-2 sm:ml-1">
              <Button asChild variant="outline" size="icon" className="size-12">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub de Sebastián Ponce"
                >
                  <GithubIcon />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" className="size-12">
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn de Sebastián Ponce"
                >
                  <LinkedinIcon />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-10 grid w-full max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6"
          >
            {profile.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                  {stat.value}
                </span>
                <span className="text-[11px] leading-tight text-slate-500 sm:text-xs">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div
            aria-hidden
            className="bg-dots absolute -inset-6 -z-10 rounded-3xl opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
          />

          <div className="relative overflow-hidden rounded-2xl border border-[#263b33] bg-[#111c18] shadow-[0_28px_80px_-28px_rgba(17,28,24,0.5)]">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-lime-300 via-emerald-400 to-transparent" />
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-4">
              <div className="flex items-center gap-1.5">
                <span className="size-2.5 rounded-full bg-rose-400/80" />
                <span className="size-2.5 rounded-full bg-amber-400/80" />
                <span className="size-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[11px] text-slate-300">
                perfil.ts
              </span>
              <span className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                TS
              </span>
            </div>

            <div className="overflow-x-auto px-5 py-7 sm:px-7">
              <pre
                aria-hidden
                className="font-mono text-[13px] leading-8 whitespace-pre"
              >
                <code>
                  {codeLines.map((line) => (
                    <span key={line.n} className="flex">
                      <span className="w-6 shrink-0 text-right text-slate-600 select-none">
                        {line.n}
                      </span>
                      <span className="pl-4">{line.content}</span>
                    </span>
                  ))}
                </code>
              </pre>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-white/[0.03] px-5 py-4">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                <Sparkles className="size-3 text-lime-300" />
                open to work
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-300">
                <MapPin className="size-3" />
                {profile.location}
              </span>
            </div>
          </div>

          <motion.div
            animate={float(6)}
            className="absolute -top-5 -right-3 hidden items-center gap-2 rounded-xl border border-[#d9dfd4] bg-[#fffefa] px-3 py-2 shadow-lg shadow-slate-900/5 sm:flex"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-[#edf4df] text-primary">
              <PanelsTopLeft className="size-4" />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-xs font-semibold text-slate-900">
                Desarrollo Full-Stack
              </span>
              <span className="font-mono text-[10px] text-slate-500">
                Next.js · TypeScript
              </span>
            </div>
          </motion.div>

          <motion.div
            animate={float(7, 0.8)}
            className="absolute -bottom-5 -left-3 hidden items-center gap-2 rounded-xl border border-[#d9dfd4] bg-[#fffefa] px-3 py-2 shadow-lg shadow-slate-900/5 sm:flex"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-[#edf4df] text-primary">
              <Database className="size-4" />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-xs font-semibold text-slate-900">
                Datos &amp; Procesos
              </span>
              <span className="font-mono text-[10px] text-slate-500">
                PostgreSQL · Python
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
