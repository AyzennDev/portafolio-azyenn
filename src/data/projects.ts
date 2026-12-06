export type ProjectCategory = "Web Full-Stack" | "Escritorio / Python";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  stack: string[];
  demoUrl: string;
  repoUrl: string;
  image: string;
  year: string;
  role: string;
  architecture: string;
  challenges: string[];
  features: string[];
}

export const projectFilters = ["Todos", ...new Set<ProjectCategory>([
  "Web Full-Stack",
  "Escritorio / Python",
])] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export const projects: Project[] = [
  {
    id: "sitmed",
    title: "SITMED",
    category: "Web Full-Stack",
    description:
      "Plataforma web diseñada para digitalizar y controlar el ciclo de esterilización de instrumental quirúrgico en un entorno hospitalario, garantizando trazabilidad completa por lotes y procesos.",
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma ORM",
      "Ant Design",
      "Tailwind CSS",
    ],
    demoUrl: "https://sitmed-demo.vercel.app",
    repoUrl: "https://github.com/usuario/sitmed",
    image: "/projects/sitmed.svg",
    year: "2025",
    role: "Diseño & desarrollo full-stack",
    architecture:
      "Aplicación full-stack sobre Next.js App Router con Server Actions para las operaciones críticas, PostgreSQL como fuente de verdad y Prisma ORM para el modelo de datos. La interfaz combina componentes de Ant Design con utilidades de Tailwind CSS y separa la lógica de trazabilidad en servicios reutilizables.",
    challenges: [
      "Modelar el ciclo de esterilización como una máquina de estados auditable por lote, instrumental y proceso.",
      "Diseñar consultas eficientes para reconstruir la trazabilidad completa de cada lote sin degradar la experiencia.",
      "Definir permisos y registros de auditoría para distintos roles del flujo hospitalario.",
    ],
    features: [
      "Registro de lotes con trazabilidad por etapa del proceso de esterilización.",
      "Historial auditable de movimientos, responsables y tiempos por equipo.",
      "Búsqueda y filtrado avanzado por lote, instrumental, área y estado.",
      "Panel de control con indicadores operativos y alertas de procesos.",
      "Gestión de usuarios y roles con permisos diferenciados.",
    ],
  },
  {
    id: "valorant-tournament",
    title: "Plataforma de Torneos Valorant",
    category: "Web Full-Stack",
    description:
      "Aplicación web interactiva para la gestión de torneos de esports con brackets dinámicos, resultados por mapa en modal, sistema de Pick'Em, sección de sponsors y panel administrativo.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
    ],
    demoUrl: "https://torneo-valorant.vercel.app",
    repoUrl: "https://github.com/usuario/valorant-tournament",
    image: "/projects/valorant.svg",
    year: "2026",
    role: "Diseño & desarrollo frontend",
    architecture:
      "Interfaz construida con Next.js y TypeScript, componentes de shadcn/ui sobre Radix y animaciones con Framer Motion. El estado del torneo se modela de forma tipada para alimentar brackets, resultados y Pick'Em desde una única fuente de datos, con un panel administrativo para actualizar el progreso.",
    challenges: [
      "Renderizar brackets de eliminación con tamaños variables y mantenerlos legibles en móvil.",
      "Sincronizar resultados por mapa y actualizaciones del panel administrativo sin recargar vistas.",
      "Diseñar un sistema visual intenso pero consistente, sin sacrificar accesibilidad ni rendimiento.",
    ],
    features: [
      "Brackets dinámicos con avance automático de rondas y enfrentamientos.",
      "Resultados por mapa en un modal con marcador y detalles de la serie.",
      "Sistema de Pick'Em para que los usuarios pronostiquen los cruces.",
      "Sección de sponsors y presentación de equipos participantes.",
      "Panel administrativo para gestionar torneos, equipos y resultados.",
    ],
  },
  {
    id: "pos-cafeteria",
    title: "POS e Inventario para Cafetería",
    category: "Escritorio / Python",
    description:
      "Aplicación de escritorio autónoma para punto de venta, control de stock en tiempo real y generación automatizada de reportes financieros y de inventario en Excel.",
    stack: ["Python", "Tkinter", "SQLite", "Pandas"],
    demoUrl: "https://github.com/usuario/pos-cafeteria/releases",
    repoUrl: "https://github.com/usuario/pos-cafeteria",
    image: "/projects/pos.svg",
    year: "2025",
    role: "Desarrollo de escritorio",
    architecture:
      "Aplicación de escritorio en Python con Tkinter, persistencia local en SQLite y Pandas para la construcción de reportes. La lógica de ventas, inventario y caja se organiza en módulos independientes que comparten una capa de acceso a datos, permitiendo operar sin conexión a internet.",
    challenges: [
      "Mantener consistente el stock frente a ventas simultáneas y ajustes manuales de inventario.",
      "Diseñar reportes en Excel claros y reutilizables sin depender de servicios externos.",
      "Construir una interfaz de escritorio rápida y operable con teclado en horarios de alta demanda.",
    ],
    features: [
      "Punto de venta con carrito, medios de pago y cierre de caja.",
      "Control de stock en tiempo real con alertas de bajo inventario.",
      "Reportes financieros y de inventario exportados a Excel.",
      "Historial de ventas y consulta de movimientos por fecha.",
      "Operación local sin necesidad de conexión permanente.",
    ],
  },
  {
    id: "japanese-learning",
    title: "App de Aprendizaje de Japonés",
    category: "Escritorio / Python",
    description:
      "Herramienta de escritorio para la práctica de vocabulario español-japonés y reconocimiento de silabarios (Hiragana y Katakana) con persistencia de progreso local.",
    stack: ["Python", "CustomTkinter", "SQLite"],
    demoUrl: "https://github.com/usuario/japanese-app/releases",
    repoUrl: "https://github.com/usuario/japanese-app",
    image: "/projects/japanese.svg",
    year: "2025",
    role: "Desarrollo de escritorio",
    architecture:
      "Aplicación de escritorio en Python con CustomTkinter y SQLite para almacenar vocabulario, sesiones y progreso. La navegación se organiza en vistas de práctica y repaso, con lógica de repetición y persistencia local para conservar el avance entre sesiones.",
    challenges: [
      "Estructurar el contenido de vocabulario y silabarios para permitir práctica y repaso sin duplicar datos.",
      "Persistir el progreso de forma simple y confiable en un entorno de escritorio local.",
      "Mantener una interfaz clara para caracteres japoneses y textos en español.",
    ],
    features: [
      "Práctica de vocabulario español-japonés por categorías.",
      "Ejercicios de reconocimiento de Hiragana y Katakana.",
      "Persistencia local del progreso y estadísticas de acierto.",
      "Modos de repaso para reforzar contenido con errores previos.",
      "Interfaz de escritorio con soporte para caracteres japoneses.",
    ],
  },
];
