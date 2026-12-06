import {
  BarChart3,
  Code2,
  Database,
  type LucideIcon,
} from "lucide-react";

import { asset } from "@/lib/base-path";

export const profile = {
  name: "Sebastián Ponce",
  brand: "Ayzenndev",
  role: "Ingeniero en Informática & Desarrollador Full-Stack",
  headline: "Ingeniero en Informática & Desarrollador Full-Stack",
  status: "Ingeniería en Informática · INACAP",
  email: "sebastianponce98@gmail.com",
  phone: "+56 9 2384 8647",
  location: "Rancagua, Región de O'Higgins, Chile",
  availability: "Disponible para oportunidades laborales y proyectos",
  summary:
    "Desarrollador Full-Stack con formación en Ingeniería en Informática, enfocado en construir aplicaciones web modernas, sistemas de gestión escalables y soluciones que integran datos y procesos.",
  socials: {
    github: "https://github.com/AyzennDev",
    linkedin: "https://www.linkedin.com/in/sebastian-ponce-243799173",
  },
  cv: asset("/cv/sebastian-ponce-cv.pdf"),
  stats: [
    { value: "2026", label: "Egreso de Ingeniería" },
    { value: "4", label: "Proyectos destacados" },
    { value: "Full-Stack", label: "Perfil de desarrollo" },
  ],
};

export type StackCategory = {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  items: string[];
};

export const stackCategories: StackCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Interfaces modernas, accesibles y responsivas.",
    icon: Code2,
    items: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Ant Design",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    label: "Backend & Bases de Datos",
    description: "Modelado de datos, APIs y persistencia.",
    icon: Database,
    items: [
      "PostgreSQL",
      "Prisma ORM",
      "SQLite",
      "SQL",
      "Python",
      "Java",
    ],
  },
  {
    id: "datos",
    label: "Datos & Herramientas",
    description: "Análisis, reportes y flujo de trabajo diario.",
    icon: BarChart3,
    items: ["Power BI", "Pandas", "Excel", "Git", "VS Code"],
  },
];

export const softSkills = [
  "Trabajo en equipo",
  "Resolución de problemas",
  "Comunicación efectiva",
  "Pensamiento analítico",
  "Proactividad",
  "Gestión de proyectos",
];

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Básico" },
];

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  mode: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "2025 — 2026",
    role: "Soporte TI",
    company: "ST-Guerrero y Céspedes",
    mode: "Experiencia laboral",
    location: "Rancagua, Chile",
    summary:
      "Soporte técnico a usuarios y resolución de incidencias diarias, combinando diagnóstico de red y desarrollo de lógica de control de procesos.",
    bullets: [
      "Soporte técnico a usuarios y resolución de incidencias diarias.",
      "Diagnóstico de conectividad de red y configuración de equipos.",
      "Desarrollo de lógica de control de procesos según requerimientos internos.",
      "Documentación de soluciones y seguimiento de casos hasta su cierre.",
    ],
    stack: ["Soporte TI", "Redes", "Automatización", "Excel"],
  },
  {
    period: "Egreso 2026",
    role: "Ingeniería en Informática",
    company: "INACAP",
    mode: "Formación profesional",
    location: "Chile",
    summary:
      "Formación integral en arquitectura de software, desarrollo full-stack, bases de datos y gestión de proyectos TI.",
    bullets: [
      "Arquitectura de software y diseño de sistemas.",
      "Desarrollo full-stack de aplicaciones web.",
      "Diseño, modelado y gestión de bases de datos.",
      "Gestión de proyectos TI y trabajo colaborativo.",
    ],
    stack: [
      "Arquitectura",
      "Full-Stack",
      "Bases de Datos",
      "Gestión de Proyectos",
    ],
  },
];

export type EducationItem = {
  title: string;
  institution: string;
  period: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    title: "Técnico de Nivel Superior Analista Programador",
    institution: "INACAP",
    period: "2023 — 2024",
    detail: "Titulado.",
  },
  {
    title: "Especialización Desarrollador Full Stack",
    institution: "INACAP",
    period: "2025",
    detail: "Desarrollo de aplicaciones, bases de datos y metodologías ágiles.",
  },
];

export const certifications = [
  {
    title: "Desarrollo de Aplicaciones Básicas",
    issuer: "INACAP",
    year: "2025",
  },
  { title: "Desarrollador Full Stack", issuer: "INACAP", year: "2025" },
  {
    title: "Bootcamp Habilidades Transversales",
    issuer: "INACAP",
    year: "2025",
  },
  { title: "Seminario Digitech", issuer: "INACAP", year: "2025" },
];

export const navLinks = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Stack", href: "#stack" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Contacto", href: "#contacto" },
];
