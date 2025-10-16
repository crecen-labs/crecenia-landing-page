# CrecenIA landing page

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/ceradevs-projects/v0-crecen-ia-landing-page)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/tAA8D34W1Fl)

Landing page oficial de Crecen IA desarrollada con Next.js 15, Tailwind CSS y animaciones de Framer Motion. Incluye formularios con envíos vía Resend, acciones rápidas flotantes y páginas específicas para la solicitud de demos personalizadas.

## Índice
- [Enlaces rápidos](#enlaces-rápidos)
- [Características clave](#características-clave)
- [Stack tecnológico](#stack-tecnológico)
- [Requisitos previos](#requisitos-previos)
- [Instalación y comandos](#instalación-y-comandos)
- [Variables de entorno](#variables-de-entorno)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Contenido principal](#contenido-principal)
- [Formularios y automatización](#formularios-y-automatización)
- [Personalización](#personalización)
- [Despliegue](#despliegue)
- [Sincronización con v0.app](#sincronización-con-v0app)
- [Licencia](#licencia)

## Enlaces rápidos
- **Producción:** [https://vercel.com/ceradevs-projects/v0-crecen-ia-landing-page](https://vercel.com/ceradevs-projects/v0-crecen-ia-landing-page)
- **Editor de la landing en v0:** [https://v0.app/chat/projects/tAA8D34W1Fl](https://v0.app/chat/projects/tAA8D34W1Fl)

## Características clave
- Páginas `Home` y `Solicitar demo` con secciones animadas y contenido impulsado por datos.
- Formularios de contacto y demo conectados a Resend y webhooks configurables.
- Menú de navegación con comportamiento responsive, dropdown de casos de uso y scroll suave a secciones.
- Panel de acciones flotantes con CTA hacia WhatsApp y atajos de contacto.
- Sistema de diseño con Tailwind, fuentes Orbitron / Roboto Mono / Inter y colores gestionados por CSS variables.

## Stack tecnológico
- **Framework:** Next.js 15 (App Router) + React 19.
- **Lenguaje:** TypeScript.
- **Estilos:** Tailwind CSS, tailwindcss-animate y utilidades personalizadas (`cn`).
- **Animaciones:** Framer Motion.
- **Componentes/íconos:** lucide-react, Radix Slot.
- **Email & automatización:** Resend, webhooks opcionales vía fetch.
- **Analítica:** @vercel/analytics.
- **Gestor de paquetes:** pnpm (lockfile en `pnpm-lock.yaml`).

## Requisitos previos
- Node.js 20 LTS o superior (Next.js 15 requiere al menos Node 18.18; se recomienda Node 20).
- pnpm 10 (habilita Corepack con `corepack enable` si no lo tienes instalado).
- Cuenta en Resend y dominio verificado para envíos en producción (opcional pero recomendado).

## Instalación y comandos
```bash
# Instalar dependencias
pnpm install

# Entorno de desarrollo
pnpm dev

# Build de producción
pnpm build

# Ejecutar la build localmente
pnpm start
```

## Variables de entorno
Crea un archivo `.env.local` (no se versiona) y define según tus necesidades:

```env
# Resend (requerido para enviar emails)
RESEND_API_KEY=tu_clave_api_de_resend
RESEND_FROM_EMAIL=notificaciones@crecenia.com
# Opcional: destinatario alternativo. Si se omite se usa RESEND_FROM_EMAIL.
RESEND_NOTIFICATION_EMAIL=contacto@crecenia.com

# Webhooks opcionales para integraciones externas
CONTACT_FORM_WEBHOOK_URL=https://hooks.zapier.com/...
DEMO_FORM_WEBHOOK_URL=https://hooks.zapier.com/...
```

- Si Resend no está configurado los formularios siguen funcionando, pero los envíos se registran en logs del servidor.
- Para priorizar un webhook sobre otro, ajusta el orden en `config/integrations.ts`.

## Estructura del proyecto
- `app/` – Rutas y componentes server/client (por ejemplo `page.tsx`, `solicitar-demo/page.tsx`).
- `components/` – Componentes reutilizables, layouts, secciones y UI (`components/layout`, `components/sections`, `components/ui`).
- `config/` – Configuración de marca, navegación, contacto, metadatos y formularios (`config/site.ts`, `config/contact.ts`, `config/forms.ts`).
- `data/` – Contenido en estructuras TypeScript que nutren las secciones (servicios, testimonios, paquetes, casos de uso, etc.).
- `hooks/` – Hooks de cliente para scroll, visibilidad del header y temas.
- `lib/` – Utilidades compartidas, acciones de servidor y composición de emails (`lib/actions/formHandlers.ts`, `lib/email.ts`).
- `public/` – Activos estáticos (logos, iconos, imágenes).
- `styles/` – Configuración global de Tailwind y variables de marca (`styles/globals.css`).
- `tailwind.config.ts`, `tsconfig.json`, `next.config.mjs` – Configuración del stack.

## Contenido principal
- **Hero + demo del chatbot:** Presentación del servicio y simulación interactiva del asistente.
- **Servicios y paquetes:** Información proveniente de `data/services` y `data/packages`.
- **Casos de uso:** Dropdown en navegación y páginas dedicadas impulsadas por `data/use-cases`.
- **Testimonios y equipo:** Datos mantenidos en `data/testimonials` y `data/team`.
- **CTA final:** Sección `CTASection` con formulario de contacto, suscripción y enlaces sociales.
- **Página de demo:** `app/solicitar-demo/page.tsx` incorpora puntos diferenciadores, proceso y formulario extendido.

## Formularios y automatización
- Los formularios (`ContactFormCard`, `DemoForm`) usan Server Actions (`lib/actions/formHandlers.ts`) para validar, enviar correo y despachar webhooks.
- Las validaciones y mensajes se centralizan en `config/forms.ts` con reglas por campo y textos personalizables.
- Los correos se generan con plantillas HTML/texto en `lib/email.ts`, usando colores definidos en `config/brand.ts`.
- Si se define `DEMO_FORM_WEBHOOK_URL`, también se envía copia al webhook de contacto como respaldo (orden ajustable).
- Logs de éxito o error se emiten desde el servidor (`console.error` / `console.info`) para depuración en Vercel.

## Personalización
- **Branding y colores:** Edita variables CSS en `styles/globals.css` y la paleta en `config/brand.ts`.
- **Tipografías y metadatos:** Ajusta `config/site.ts` (Google Fonts y metadatos SEO/OG).
- **Navegación y casos de uso:** Actualiza `config/navigation.ts` y `data/use-cases`.
- **Contacto y redes:** Configura teléfono, correo, CTA de WhatsApp y redes en `config/contact.ts`.
- **Contenido estructurado:** Modifica textos y elementos en la carpeta `data/` según la vertical o servicio.
- **Acciones flotantes:** Revisa `components/layout/floating-actions.tsx` para habilitar nuevas opciones.

## Despliegue
1. Configura las variables de entorno en Vercel (o la plataforma elegida).
2. Ejecuta `pnpm build` localmente si quieres validar antes de subir.
3. Sube los cambios al repositorio principal; Vercel detecta el commit y despliega automáticamente.
4. Utiliza `pnpm start` en servidores Node si prefieres un despliegue manual.

## Licencia
Código distribuido bajo licencia ISC (ver `package.json`).
