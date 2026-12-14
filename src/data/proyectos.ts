/**
 * Lista de proyectos del portafolio.
 * Para añadir uno nuevo, copia un objeto, cambia sus datos y pon
 * sus imágenes en public/proyectos/<slug>/.
 */
export type Proyecto = {
  slug: string;
  nombre: string;
  resumen: string;
  problema: string;
  destacados: string[];
  tecnologias: string[];
  ficha: [string, string][];
  demo?: string;
  codigo?: string;
  imagen: { src: string; alt: string; ancho: number; alto: number };
};

export const proyectos: Proyecto[] = [
  {
    slug: "gestor-dnd",
    nombre: "Gestor de personajes 5e",
    resumen:
      "App web para crear y llevar en partida hojas de personaje de rol de mesa compatibles con 5e (reglas 2024), con contenido homebrew activable por personaje.",
    problema:
      "Llevar la hoja en papel obliga a calcular a mano y se desordena en partida. La app crea el personaje paso a paso, calcula sola la CA, salvaciones, habilidades y conjuros, y guarda el estado de la partida.",
    destacados: [
      "Seguridad robusta: políticas RLS en Supabase con pruebas automáticas, cabeceras de seguridad y límites de tamaño.",
      "Inicio de sesión con Google o como invitado, copia de seguridad y opción de borrar todos los datos.",
      "Motor de reglas independiente y probado, y contenido homebrew por paquetes JSON sin tocar código.",
      "Diseño pensado primero para celular, con modo claro y oscuro.",
    ],
    tecnologias: [
      "TypeScript",
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "Supabase",
      "Zod",
      "Vitest",
      "Playwright",
      "Vercel",
    ],
    ficha: [
      ["Lenguaje", "TypeScript"],
      ["Framework", "Next.js 16"],
      ["Base de datos", "Supabase"],
      ["Acceso", "Google OAuth"],
      ["Pruebas", "Vitest · Playwright"],
      ["Despliegue", "Vercel"],
    ],
    demo: "https://gestor-dnd.vercel.app",
    codigo: "https://github.com/Heyther-vergara/Gestor-dnd",
    imagen: {
      src: "/proyectos/gestor-dnd/escritorio.png",
      alt: "Hoja de personaje del Gestor de personajes 5e en escritorio, modo oscuro",
      ancho: 1152,
      alto: 181,
    },
  },
];
