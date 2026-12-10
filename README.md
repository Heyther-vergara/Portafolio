# Portafolio de Heyther Vergara

Sitio personal de portafolio: proyectos, servicios freelance y contacto. Hecho con Next.js 16, React 19, TypeScript y Tailwind CSS 4.

## Empezar

Requisitos: Node 22 o superior y pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Comandos

| Comando      | Qué hace                    |
| ------------ | --------------------------- |
| `pnpm dev`   | Servidor de desarrollo      |
| `pnpm build` | Build de producción         |
| `pnpm start` | Sirve el build de producción |
| `pnpm lint`  | ESLint                      |

## Dónde cambiar el contenido

- **Textos personales, tecnologías y servicios:** `src/data/perfil.ts`
- **Proyectos:** `src/data/proyectos.ts`. Para añadir uno, copia un objeto de la lista, cambia sus datos y pon sus imágenes en `public/proyectos/<slug>/`.
- **Diseño de las secciones:** `src/app/page.tsx` y `src/components/`.

## Formulario de contacto

El formulario usa [Formspree](https://formspree.io). Define la variable de entorno `NEXT_PUBLIC_FORMSPREE_ID` con el código del formulario (en Vercel: Settings → Environment Variables). Si no está definida, la sección de contacto muestra solo el correo y GitHub.
