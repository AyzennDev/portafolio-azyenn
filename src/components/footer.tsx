import { ArrowUp, Mail, MapPin } from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { navLinks, profile } from "@/content/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50/70">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex flex-col items-start gap-4">
            <a href="#inicio" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary font-mono text-[13px] font-semibold text-white shadow-sm shadow-indigo-600/20">
                SP
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-sm font-semibold tracking-tight text-slate-900">
                  {profile.name}
                </span>
                <span className="mt-1 font-mono text-[10px] font-medium tracking-[0.16em] text-slate-500 uppercase">
                  {profile.brand}
                </span>
              </span>
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600">
              Ingeniero en Informática y desarrollador Full-Stack. Construyo
              aplicaciones web, sistemas de gestión y soluciones que integran
              datos y procesos.
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              Disponible para oportunidades
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
              Navegación
            </h3>
            <nav aria-label="Navegación del pie" className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-slate-600 transition-colors hover:text-indigo-600"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={profile.cv}
                download
                className="w-fit text-sm text-slate-600 transition-colors hover:text-indigo-600"
              >
                Descargar CV
              </a>
            </nav>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
              Contacto
            </h3>
            <div className="flex flex-col gap-2 text-sm text-slate-600">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-indigo-600"
              >
                <Mail className="size-3.5 text-slate-500" />
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-3.5 text-slate-500" />
                Rancagua, Chile
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-indigo-200 hover:text-indigo-600"
              >
                <GithubIcon className="size-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-indigo-200 hover:text-indigo-600"
              >
                <LinkedinIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            © {year} {profile.name}. Todos los derechos reservados.
          </p>
          <p className="font-mono text-[10px] text-slate-500">
            Construido con Next.js · Tailwind CSS · Framer Motion
          </p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-indigo-600"
          >
            Volver arriba
            <ArrowUp className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
