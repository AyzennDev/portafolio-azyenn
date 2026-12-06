"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { profile } from "@/content/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Contacto desde portafolio — ${name}`);
    const body = encodeURIComponent(
      `Hola Sebastián,\n\n${message}\n\n— ${name}\n${email}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section
      id="contacto"
      className="relative scroll-mt-24 overflow-hidden py-20 md:py-28"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/8 blur-3xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_-40px_rgba(15,23,42,0.35)]">
            <div className="grid gap-10 p-7 sm:p-9 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:p-12">
              <div className="flex flex-col">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.18em] text-indigo-600 uppercase">
                  <span className="size-1.5 rounded-full bg-indigo-500" />
                  {"// contacto"}
                </span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 text-balance sm:text-4xl">
                  ¿Conversamos sobre tu próximo proyecto?
                </h2>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-600">
                  Estoy disponible para oportunidades laborales y proyectos.
                  Escríbeme y te responderé a la brevedad.
                </p>

                <div className="mt-8 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-indigo-600">
                        <Mail className="size-4" />
                      </span>
                      <div className="flex flex-col">
                        <span className="font-mono text-[10px] tracking-wide text-slate-500 uppercase">
                          Email
                        </span>
                        <a
                          href={`mailto:${profile.email}`}
                          className="text-sm font-medium text-slate-800 transition-colors hover:text-indigo-600"
                        >
                          {profile.email}
                        </a>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={copyEmail}
                      aria-live="polite"
                      className="min-w-28 shrink-0 justify-center"
                    >
                      {copied ? (
                        <>
                          <Check className="text-emerald-600" />
                          ¡Copiado!
                        </>
                      ) : (
                        <>
                          <Copy />
                          Copiar correo
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <a
                      href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-colors hover:border-indigo-200 hover:bg-indigo-50/40"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-indigo-600">
                        <Phone className="size-4" />
                      </span>
                      <div className="flex flex-col">
                        <span className="font-mono text-[10px] tracking-wide text-slate-500 uppercase">
                          Teléfono
                        </span>
                        <span className="text-sm font-medium text-slate-800">
                          {profile.phone}
                        </span>
                      </div>
                    </a>

                    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-indigo-600">
                        <MapPin className="size-4" />
                      </span>
                      <div className="flex flex-col">
                        <span className="font-mono text-[10px] tracking-wide text-slate-500 uppercase">
                          Ubicación
                        </span>
                        <span className="text-sm font-medium text-slate-800">
                          Rancagua, Chile
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GithubIcon />
                      GitHub
                      <ArrowUpRight className="size-3.5 text-slate-500" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <LinkedinIcon />
                      LinkedIn
                      <ArrowUpRight className="size-3.5 text-slate-500" />
                    </a>
                  </Button>
                  <Badge variant="success" className="ml-auto hidden sm:inline-flex">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    Respuesta en 24—48 h
                  </Badge>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase"
                    >
                      Nombre
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Tu nombre"
                      className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-xs transition-colors outline-none placeholder:text-slate-500 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="email"
                      className="font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="tu@email.com"
                      className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 shadow-xs transition-colors outline-none placeholder:text-slate-500 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/20"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Cuéntame sobre la oportunidad o proyecto..."
                    className="resize-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm leading-relaxed text-slate-900 shadow-xs transition-colors outline-none placeholder:text-slate-500 focus:border-indigo-300 focus:ring-2 focus:ring-indigo-500/20"
                  />
                </div>

                <Button type="submit" className="mt-1 w-full" size="lg">
                  <Send />
                  Enviar mensaje
                </Button>

                {sent ? (
                  <p className="flex items-start gap-1.5 text-xs leading-relaxed text-emerald-700">
                    <Check className="mt-0.5 size-3.5 shrink-0" />
                    Se abrió tu cliente de correo. Si no ocurrió, escríbeme
                    directamente a {profile.email}.
                  </p>
                ) : (
                  <p className="text-[11px] leading-relaxed text-slate-500">
                    Este formulario abre tu cliente de correo con el mensaje
                    listo para enviar.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
