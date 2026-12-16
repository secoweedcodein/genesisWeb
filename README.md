# Génesis Montaje Industrial — sitio corporativo

Sitio web corporativo de Génesis Montaje Industrial construido con Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4 y Resend.

## Requisitos

- Node.js `>= 20.9`
- npm

## Desarrollo

```bash
npm install
npm run dev
```

El sitio queda disponible en `http://localhost:3000`.

## Scripts

```bash
npm run dev        # servidor de desarrollo
npm run build      # build de producción
npm run start      # servidor de producción
npm run lint       # ESLint
npm run typecheck  # verificación de tipos
npm test           # pruebas con Vitest
```

## Variables de entorno

Copiar `.env.example` a `.env.local` y completar según el entorno:

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública del sitio (metadatos, sitemap, JSON-LD). Por defecto `https://www.genesismi.cl`. |
| `RESEND_API_KEY` | Envío automático del formulario de contacto. Si no está definido, la interfaz ofrece un enlace `mailto:` con el mensaje listo. |
| `CONTACT_TO_EMAIL` | Destinatario de las consultas. Por defecto `genesis@genesismi.cl`. |
| `CONTACT_FROM_EMAIL` | Remitente verificado en Resend, por ejemplo `Génesis Montaje Industrial <web@genesismi.cl>`. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Reservadas para una futura integración con Cloudflare Turnstile. No son necesarias para el funcionamiento actual. |

Para habilitar el envío real con Resend, el dominio del remitente debe estar verificado en la cuenta de Resend. El formulario incluye validación en cliente y servidor, honeypot, control de tiempo mínimo, verificación de origen y límite básico de solicitudes por IP.

## Estructura

```text
src/
  app/
    api/contacto/route.ts    endpoint del formulario
    nosotros/                historia, misión, visión, pilares y equipo
    servicios/               índice y páginas dinámicas por área
    proyectos/               capacidades en terreno (sin fichas por proyecto)
    equipamiento/            maquinaria e instalaciones
    clientes/                clientes y partners
    contacto/                datos y formulario
    privacidad/              política de privacidad
    sitemap.ts, robots.ts, manifest.ts
  components/                encabezado, pie, tarjetas, formulario, etc.
  content/                   datos editables de empresa, servicios, clientes y equipos
  lib/                       utilidades y esquema Zod de contacto
public/
  images/                    fotos, logos y recortes de material oficial
  og.jpg                     imagen para redes sociales
```

## Contenido y decisiones editoriales

- **Servicios:** Eléctrica, Mecánica y Piping, Metalmecánica, Tecnología e Innovación.
- **Cifras publicadas:** `1000+` proyectos, `25` años, `80` trabajadores.
- **Proyectos:** no se publican fichas de proyectos individuales. `/proyectos` muestra capacidades y formas de trabajo; las URLs antiguas de portafolio redirigen a `/proyectos`.
- **Maipú:** la planta se presenta como **en ejecución**, sin usar imágenes de render como si fueran fotografías de la instalación.
- **Integradores oficiales:** solo Rockwell Automation, AVEVA y Schmersal. El resto se presenta como partners o marcas con las que se trabaja.
- **Imágenes:** las fotos y logos provienen de material oficial de la empresa (presentación y archivos de la web anterior). El logo se procesó a versiones clara/oscura y se generó un icono a partir de la marca. Para reemplazar una imagen, mantener la misma ruta o actualizar la referencia en `src/content`.
- **Pendientes de material:** fotos nuevas de alta resolución, logo vectorial y fotos del equipo. Las tarjetas de equipo son tipográficas para no inventar retratos.

## SEO y redirecciones

- Metadatos por página, Open Graph, Twitter Card, JSON-LD `LocalBusiness`, `sitemap.xml`, `robots.txt` y `manifest.webmanifest`.
- `next.config.ts` contiene las redirecciones 301 desde las rutas de WordPress antiguas.
- Revisar `NEXT_PUBLIC_SITE_URL` antes de desplegar para que sitemap, canonical y JSON-LD usen el dominio definitivo.

## Despliegue en Vercel

1. Importar el repositorio en la cuenta de Vercel correspondiente.
2. Configurar las variables de entorno indicadas (al menos `NEXT_PUBLIC_SITE_URL`; `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `CONTACT_FROM_EMAIL` para el formulario).
3. Ejecutar el build (`npm run build`); Vercel detecta Next.js automáticamente.
4. Asociar el dominio cuando esté confirmado el administrador de DNS. Si el dominio `genesismi.cl` sigue apuntando al sitio anterior, actualizar los registros DNS sólo después de validar la nueva versión.
