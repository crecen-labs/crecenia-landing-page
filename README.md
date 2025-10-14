# CrecenIA landing page

*Automatically synced with your [v0.app](https://v0.app) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/ceradevs-projects/v0-crecen-ia-landing-page)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.app-black?style=for-the-badge)](https://v0.app/chat/projects/tAA8D34W1Fl)

## Overview

This repository will stay in sync with your deployed chats on [v0.app](https://v0.app).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.app](https://v0.app).

## Deployment

Your project is live at:

**[https://vercel.com/ceradevs-projects/v0-crecen-ia-landing-page](https://vercel.com/ceradevs-projects/v0-crecen-ia-landing-page)**

## Build your app

Continue building your app on:

**[https://v0.app/chat/projects/tAA8D34W1Fl](https://v0.app/chat/projects/tAA8D34W1Fl)**

## Configuración de Resend

Los formularios de contacto y solicitud de demo utilizan [Resend](https://resend.com) para enviar notificaciones por correo. Añade las siguientes variables de entorno en tu proyecto (por ejemplo, en `.env.local`):

```env
RESEND_API_KEY=tu_clave_api_de_resend
RESEND_FROM_EMAIL=notificaciones@crecenia.com
# Opcional: por defecto se usa RESEND_FROM_EMAIL si no se define
RESEND_NOTIFICATION_EMAIL=contacto@crecenia.com
```

Tras definir las variables, instala las dependencias y levanta el proyecto:

```bash
pnpm install
pnpm dev
```

## How It Works

1. Create and modify your project using [v0.app](https://v0.app)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
