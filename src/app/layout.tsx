import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const title =
  "Sebastián Ponce — Analista Programador & Desarrollador Full-Stack";
const description =
  "Portafolio de Sebastián Ponce (Ayzenndev), Analista Programador titulado y estudiante de Ingeniería en Informática. Desarrollo web, soporte técnico y soluciones orientadas a procesos.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s — Sebastián Ponce",
  },
  description,
  applicationName: "Ayzenndev — Portafolio",
  authors: [
    {
      name: "Sebastián Ponce",
      url: "https://www.linkedin.com/in/sebastian-ponce-243799173",
    },
  ],
  creator: "Sebastián Ponce",
  keywords: [
    "Sebastián Ponce",
    "Ayzenndev",
    "Analista Programador",
    "Desarrollador Full-Stack",
    "Estudiante Ingeniería en Informática",
    "Portafolio",
    "JavaScript",
    "Python",
    "MySQL",
    "Soporte Técnico",
    "Rancagua",
  ],
  openGraph: {
    type: "website",
    locale: "es_CL",
    title,
    description,
    siteName: "Ayzenndev",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f1",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
