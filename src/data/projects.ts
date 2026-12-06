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
    year: "2026",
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
    demoUrl: "https://valorant-cup-2026.vercel.app/#matches",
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
    id: "pymehub",
    title: "PymeHub — Plataforma E-Commerce Multi-vendedor",
    category: "Web Full-Stack",
    description:
      "Marketplace web diseñado para digitalizar las ventas de pequeñas y medianas empresas (PYMEs) locales, centralizando múltiples tiendas y catálogos en un solo ecosistema de compra con pagos integrados.",
    stack: ["Python", "Flask", "PostgreSQL", "Mercado Pago API", "HTML/CSS"],
    demoUrl: "https://ayzenndev.github.io/pymehub/",
    repoUrl: "https://github.com/AyzennDev/pymehub",
    image: "/projects/pymehub.jpg",
    year: "2025",
    role: "Desarrollo full-stack",
    architecture:
      "Backend en Python con Flask y PostgreSQL como base de datos relacional, estructurado para soportar múltiples vendedores dentro de un mismo ecosistema: cada tienda administra su propio catálogo, inventario y perfil, mientras las órdenes se consolidan en un flujo común. El checkout se integra con la API de Mercado Pago para procesar pagos reales y gestionar los estados de cada transacción.",
    challenges: [
      "Modelar una arquitectura multi-vendedor con inventarios, perfiles de tienda y órdenes independientes sobre una única base de datos relacional.",
      "Implementar un checkout real con Mercado Pago, controlando estados de transacción y confirmación de pedidos.",
      "Desarrollar la autenticación de usuarios y vendedores junto con la lógica de negocio y el modelado de datos.",
    ],
    features: [
      "Catálogo centralizado con múltiples tiendas y productos independientes.",
      "Gestión de inventario y perfil propio para cada vendedor.",
      "Checkout con pagos integrados mediante la API de Mercado Pago.",
      "Seguimiento de órdenes y estados de transacción por pedido.",
      "Autenticación separada para compradores y vendedores.",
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
];
