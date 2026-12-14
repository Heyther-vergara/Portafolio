export const perfil = {
  nombre: "Heyther Vergara",
  titulo: "Desarrollador web full stack",
  lema: "Construyo aplicaciones web seguras, rápidas y pensadas para el celular.",
  ubicacion: "Tocancipá, Colombia · Trabajo remoto",
  correo: "vheyther@gmail.com",
  github: "https://github.com/Heyther-vergara",
  sobreMi: [
    "Soy desarrollador web en Tocancipá, Colombia, y trabajo de forma remota con clientes de cualquier lugar. Me enfoco en TypeScript, Next.js y Supabase para crear aplicaciones completas: desde la interfaz hasta la base de datos, la autenticación y el despliegue.",
    "Me importa que lo que construyo sea seguro y fácil de mantener: escribo pruebas automáticas, documento las decisiones técnicas y cuido la seguridad de los datos desde el primer día.",
  ],
  tecnologias: [
    "TypeScript",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Supabase",
    "PostgreSQL",
    "Google OAuth",
    "Vercel",
    "Vitest",
    "Playwright",
    "GitHub Actions",
  ],
};

export const cifras = [
  { valor: "100%", etiqueta: "TypeScript estricto", chip: "Código tipado" },
  { valor: "RLS", etiqueta: "Seguridad en la base de datos", chip: "Probada con tests" },
  { valor: "390 px", etiqueta: "Diseño desde el celular", chip: "Responsive" },
  { valor: "CI/CD", etiqueta: "Pruebas y despliegue automáticos", chip: "GitHub + Vercel" },
];

export const servicios = [
  {
    icono: "web",
    titulo: "Páginas web",
    descripcion:
      "Sitios rápidos y adaptados al celular para negocios, profesionales y emprendimientos.",
    detalles: [
      ["Diseño", "Responsive"],
      ["Velocidad", "Optimizada"],
      ["Publicación", "Incluida"],
    ],
  },
  {
    icono: "app",
    titulo: "Aplicaciones web",
    descripcion:
      "Sistemas a la medida con usuarios, inicio de sesión (incluido Google), base de datos y panel de gestión.",
    detalles: [
      ["Usuarios", "Login y Google"],
      ["Base de datos", "Supabase"],
      ["Seguridad", "Desde el día 1"],
    ],
  },
] as const;
