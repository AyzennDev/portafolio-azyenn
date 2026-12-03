import {
  Boxes,
  Braces,
  GraduationCap,
  LayoutDashboard,
  type LucideIcon,
} from "lucide-react";

export type Accent = "indigo" | "sky" | "emerald" | "violet" | "amber" | "rose";

export type ProjectCategory = "Práctica" | "Académico" | "Full-Stack";

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  year: string;
  role: string;
  featured?: boolean;
  icon: LucideIcon;
  accent: Accent;
  stack: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
  links?: { repo?: string; demo?: string };
};

export const profile = {
  name: "Sebastián Ponce",
  brand: "Ayzenndev",
  role: "Analista Programador & Desarrollador Full-Stack",
  headline: "Analista Programador & Desarrollador Full-Stack",
  status: "Estudiante de Ingeniería en Informática",
  email: "sebastianponce98@gmail.com",
  phone: "+56 9 2384 8647",
  location: "Rancagua, Región de O'Higgins, Chile",
  availability: "Disponible para oportunidades junior y proyectos",
  summary:
    "Estudiante de Ingeniería en Informática y Técnico Analista Programador con experiencia en el ciclo completo de desarrollo de software y gestión de proyectos para el sector minero. Busco aportar soluciones tecnológicas prácticas, soporte técnico y desarrollo web orientado a procesos.",
  socials: {
    github: "https://github.com/ayzenndev",
    linkedin: "https://www.linkedin.com/in/sebastian-ponce-243799173",
  },
  cv: "/cv/sebastian-ponce-cv.pdf",
  stats: [
    { value: "2024", label: "Analista Programador titulado" },
    { value: "Full-Stack", label: "Especialización en curso" },
    { value: "Minería", label: "Experiencia de práctica" },
  ],
};

export const projects: Project[] = [
  {
    id: "practica-mineria",
    name: "Sistema de Gestión Minero",
    tagline: "Práctica profesional en el sector minero",
    description:
      "Participación en el ciclo completo de desarrollo de software y gestión de proyectos para el sector minero. El trabajo combinó análisis de requerimientos, desarrollo de soluciones y soporte técnico nivel I a usuarios internos, coordinando necesidades entre distintas áreas.",
    category: "Práctica",
    year: "2025 — 2026",
    role: "Práctica profesional",
    featured: true,
    icon: Boxes,
    accent: "indigo",
    stack: ["JavaScript", "Python", "MySQL", "Excel Avanzado", "Soporte TI"],
    metrics: [
      { value: "2025—26", label: "Periodo" },
      { value: "Full-cycle", label: "Desarrollo" },
      { value: "Nivel I", label: "Soporte" },
    ],
    highlights: [
      "Colaboración en el análisis, desarrollo y documentación de software.",
      "Atención de requerimientos mediante mesa de soporte técnico nivel I.",
      "Levantamiento de procesos y coordinación con usuarios de distintas áreas.",
      "Aplicación de metodologías ágiles y comunicación efectiva en equipo.",
    ],
  },
  {
    id: "portafolio-web",
    name: "Portafolio Web Personal",
    tagline: "Sitio profesional construido con Next.js",
    description:
      "Portafolio personal diseñado y desarrollado de punta a punta con Next.js, TypeScript y Tailwind CSS. Incluye un sistema de diseño en modo claro, componentes reutilizables, animaciones sutiles y una estructura de contenido fácil de mantener.",
    category: "Full-Stack",
    year: "2026",
    role: "Diseño & desarrollo",
    featured: true,
    icon: LayoutDashboard,
    accent: "violet",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "shadcn/ui",
      "Lucide",
    ],
    metrics: [
      { value: "Next.js", label: "Framework" },
      { value: "Light UI", label: "Sistema visual" },
      { value: "Vercel", label: "Despliegue" },
    ],
    highlights: [
      "Diseño de una identidad visual minimalista con acento índigo.",
      "Componentes accesibles y reutilizables sobre Radix UI.",
      "Animaciones de entrada y micro-interacciones con Framer Motion.",
      "Contenido centralizado y tipado para editar proyectos fácilmente.",
    ],
    links: { repo: "https://github.com/ayzenndev" },
  },
  {
    id: "api-tipo-iii",
    name: "API Tipo III",
    tagline: "Proyecto de asignatura I+E",
    description:
      "Proyecto académico enfocado en el diseño e implementación de una API, aplicando análisis de requerimientos, modelado de datos y buenas prácticas de desarrollo. El trabajo permitió conectar la teoría de ingeniería de software con una entrega funcional.",
    category: "Académico",
    year: "2024",
    role: "Desarrollo académico",
    icon: Braces,
    accent: "emerald",
    stack: ["JavaScript", "API REST", "MySQL", "Diseño de sistemas"],
    metrics: [
      { value: "API", label: "Tipo de proyecto" },
      { value: "I+E", label: "Asignatura" },
      { value: "2024", label: "Año" },
    ],
    highlights: [
      "Diseño de endpoints y estructura de datos para el servicio.",
      "Modelado y gestión de la base de datos relacional.",
      "Documentación técnica y presentación de la solución.",
      "Trabajo colaborativo bajo lineamientos académicos.",
    ],
  },
  {
    id: "especializacion-fullstack",
    name: "Especialización Full Stack",
    tagline: "Proyectos de formación en INACAP",
    description:
      "Conjunto de actividades y proyectos desarrollados durante la especialización Desarrollador Full Stack de INACAP. El programa cubrió desarrollo de aplicaciones, diseño y gestión de bases de datos, junto con buenas prácticas de trabajo en equipo.",
    category: "Académico",
    year: "2025",
    role: "Formación",
    icon: GraduationCap,
    accent: "sky",
    stack: [
      "JavaScript",
      "Python",
      "MySQL",
      "Diseño y Gestión de BD",
      "Diseño Ágil de Sistemas",
    ],
    metrics: [
      { value: "2025", label: "Año" },
      { value: "Full-Stack", label: "Especialización" },
      { value: "INACAP", label: "Institución" },
    ],
    highlights: [
      "Desarrollo de aplicaciones básicas y ejercicios guiados.",
      "Diseño y gestión de bases de datos relacionales.",
      "Aplicación de metodologías ágiles en entregas de curso.",
      "Fortalecimiento de habilidades transversales y trabajo en equipo.",
    ],
  },
];

export const filters = ["Todos", "Práctica", "Académico", "Full-Stack"] as const;

export type Filter = (typeof filters)[number];

export type StackCategory = {
  id: string;
  label: string;
  description: string;
};

export const stackCategories: StackCategory[] = [
  {
    id: "desarrollo",
    label: "Desarrollo",
    description: "Lenguajes y tecnologías para construir soluciones web.",
  },
  {
    id: "backend",
    label: "Backend & datos",
    description: "Lógica, APIs y persistencia de información.",
  },
  {
    id: "sistemas",
    label: "Sistemas",
    description: "Diseño, análisis y modelado de soluciones.",
  },
  {
    id: "herramientas",
    label: "Soporte",
    description: "Atención de usuarios, documentación y herramientas.",
  },
];

export type Tech = { name: string; detail: string };

export const stack: Record<string, Tech[]> = {
  desarrollo: [
    { name: "JavaScript", detail: "Lenguaje principal" },
    { name: "HTML & CSS", detail: "Interfaces web" },
    { name: "React", detail: "En formación" },
    { name: "Next.js", detail: "En formación" },
    { name: "TypeScript", detail: "En formación" },
    { name: "Tailwind CSS", detail: "En formación" },
  ],
  backend: [
    { name: "Python", detail: "Automatización & datos" },
    { name: "MySQL", detail: "Bases de datos" },
    { name: "SQL", detail: "Consultas & modelado" },
    { name: "APIs REST", detail: "Diseño de servicios" },
    { name: "Diseño y Gestión de BD", detail: "Modelado relacional" },
    { name: "Excel Avanzado", detail: "Análisis de datos" },
  ],
  sistemas: [
    { name: "Diseño Ágil de Sistemas", detail: "Análisis & modelado" },
    { name: "Ciclo de desarrollo", detail: "Análisis a entrega" },
    { name: "Gestión de proyectos", detail: "Planificación & seguimiento" },
    { name: "Documentación técnica", detail: "Procesos claros" },
    { name: "Resolución de problemas", detail: "Pensamiento analítico" },
    { name: "Metodologías ágiles", detail: "Entregas iterativas" },
  ],
  herramientas: [
    { name: "Soporte Computacional", detail: "Soporte técnico" },
    { name: "Mesa de Ayuda Nivel I", detail: "Atención de usuarios" },
    { name: "Excel Avanzado", detail: "Reportes & procesos" },
    { name: "Git & GitHub", detail: "En formación" },
    { name: "Linux", detail: "En formación" },
    { name: "Mac OS", detail: "Curso de programación" },
  ],
};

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
    period: "Sep 2025 — Mar 2026",
    role: "Práctica Profesional",
    company: "Sector minero",
    mode: "Práctica",
    location: "Región de O'Higgins, Chile",
    summary:
      "Participación en el ciclo completo de desarrollo de software y gestión de proyectos para el sector minero, junto con soporte técnico nivel I a usuarios internos.",
    bullets: [
      "Colaboración en el análisis, desarrollo y documentación de soluciones de software.",
      "Atención de requerimientos en mesa de soporte técnico nivel I.",
      "Coordinación con distintos equipos para levantar procesos y necesidades.",
      "Aplicación de comunicación efectiva, proactividad y pensamiento analítico.",
    ],
    stack: ["JavaScript", "Python", "MySQL", "Soporte TI", "Excel Avanzado"],
  },
  {
    period: "Feb 2020 — Jul 2021",
    role: "Administrativo de Despacho",
    company: "Easy S.A.",
    mode: "Jornada completa",
    location: "Rancagua, Chile",
    summary:
      "Encargado de gestionar la atención al cliente y coordinar la entrega de productos de manera eficiente.",
    bullets: [
      "Atención de clientes y resolución de consultas e incidencias.",
      "Coordinación de entregas y seguimiento de pedidos.",
      "Trabajo en equipo bajo altos estándares de servicio.",
      "Uso de Excel y registros internos para el control de despachos.",
    ],
    stack: ["Atención al cliente", "Coordinación logística", "Excel"],
  },
  {
    period: "Dic 2019 — Feb 2020",
    role: "Trainee",
    company: "McDonald's",
    mode: "Part-time",
    location: "Rancagua, Chile",
    summary:
      "Experiencia inicial en atención al público y operación de local, fortaleciendo trabajo en equipo y comunicación.",
    bullets: [
      "Atención al público y preparación de pedidos.",
      "Colaboración con el equipo en horarios de alta demanda.",
      "Cumplimiento de estándares de atención e higiene.",
    ],
    stack: ["Atención al cliente", "Trabajo en equipo"],
  },
  {
    period: "Dic 2018 — Feb 2019",
    role: "Trainee",
    company: "KFC",
    mode: "Part-time",
    location: "Rancagua, Chile",
    summary:
      "Primera experiencia laboral en atención al cliente y operación, con foco en responsabilidad y trabajo colaborativo.",
    bullets: [
      "Atención de clientes y apoyo en caja.",
      "Preparación de productos y mantención del área de trabajo.",
      "Trabajo coordinado con el equipo del local.",
    ],
    stack: ["Atención al cliente", "Responsabilidad"],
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
    title: "Ingeniería en Informática",
    institution: "INACAP",
    period: "2025 — Presente",
    detail:
      "Estudiante en curso. Especializaciones obtenidas en 2025: Desarrollo de Aplicaciones Básicas y Desarrollador Full Stack.",
  },
  {
    title: "Técnico de Nivel Superior Analista Programador",
    institution: "INACAP",
    period: "2023 — 2024",
    detail: "Titulado.",
  },
  {
    title: "Educación Básica y Media",
    institution: "Instituto de Educación de Adultos San Andrés",
    period: "2001 — 2018",
    detail: "Enseñanza completa.",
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
    year: "Bootcamp",
  },
  { title: "Seminario Digitech", issuer: "INACAP", year: "Seminario" },
  { title: "Curso Programación Mac OS", issuer: "Formación", year: "Curso" },
];

export const languages = [
  { name: "Español", level: "Nativo" },
  { name: "Inglés", level: "Básico" },
];

export const navLinks = [
  { label: "Proyectos", href: "#proyectos" },
  { label: "Stack", href: "#stack" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Contacto", href: "#contacto" },
];
