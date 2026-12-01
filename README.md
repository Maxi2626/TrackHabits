# TrackHabits

> **EN:** Habit-tracking web app (TanStack Start + Supabase) with an AI assistant (Gemini) and an event-driven automation built in n8n: every completed habit is logged to Google Sheets, and a weekly summary email is sent automatically.

![TanStack Start](https://img.shields.io/badge/TanStack_Start-React_19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?logo=supabase&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![n8n](https://img.shields.io/badge/n8n-EA4B71?logo=n8n&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-8E75B2?logo=googlegemini&logoColor=white)

**Demo:** https://habit-glow-compass.lovable.app

![Dashboard de TrackHabits](docs/dashboard.png)

## Descripción

TrackHabits es una aplicación web para registrar, visualizar y mejorar hábitos diarios. Permite crear hábitos, marcarlos como completados cada día y seguir la constancia con una racha y un resumen semanal.

Además de la app, el proyecto incluye una **automatización con n8n**: cuando el usuario completa un hábito, la app envía un evento a un webhook, n8n lo guarda en una hoja de Google Sheets y, todos los lunes, arma y envía por mail un resumen de la semana. La lógica de automatización vive fuera del código de la app, así que se puede cambiar o ampliar sin tocar el frontend.

## Funcionalidades

**Implementadas**

- Registro e inicio de sesión con email y contraseña (Supabase Auth).
- Crear, completar y eliminar hábitos diarios.
- Racha de días consecutivos y resumen semanal, calculados con los registros reales de cada usuario.
- Asistente con IA (Gemini 2.5 Flash) para consultas sobre hábitos y alimentación saludable.
- Automatización con n8n: registro de cada hábito completado en Google Sheets y reporte semanal por mail (ver [Automatización](#automatización-con-n8n)).

**En desarrollo**

- Estadísticas: la pantalla y los gráficos existen, pero hoy muestran datos de ejemplo. Falta conectarlos a los registros reales.
- Perfil: datos personales e IMC.

## Tecnologías

| Capa | Herramientas |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, TanStack Start / Router / Query, Tailwind CSS 4, shadcn/ui (Radix), Recharts |
| Backend | Server functions de TanStack Start, Supabase (Auth, PostgreSQL con Row Level Security) |
| IA | Google Gemini (`@google/genai`) |
| Automatización | n8n Cloud, Google Sheets, Gmail |
| Herramientas | Lovable, Git y GitHub |

## Arquitectura

```mermaid
flowchart LR
    U((Usuario)) --> APP[App web<br/>React + TanStack Start]
    APP <--> DB[(Supabase<br/>Auth + PostgreSQL)]
    APP --> AI[Gemini API<br/>asistente]
    APP -->|habit.completed| WH[n8n Webhook]
    WH --> SHEET[(Google Sheets<br/>registro de hábitos)]
    CRON[n8n: cada lunes 9:00] --> READ[Leer registros]
    SHEET -.-> READ
    READ --> REP[Armar reporte] --> MAIL[Gmail<br/>resumen semanal]
```

- El **frontend** maneja la interfaz y el estado; los datos se guardan en Supabase con políticas RLS, de modo que cada usuario solo accede a sus propios hábitos y registros.
- Las **server functions** de TanStack Start se encargan de las llamadas que requieren secretos (Gemini y n8n).
- **n8n** recibe los eventos de la app y ejecuta la automatización de forma independiente.

### Modelo de datos

| Tabla | Campos principales |
| --- | --- |
| `profiles` | `id` (usuario de Auth), `full_name`, `avatar_url` |
| `habits` | `id`, `user_id`, `name`, `description`, `icon`, `color`, `target_per_week` |
| `habit_logs` | `id`, `habit_id`, `user_id`, `log_date`, `note` (único por hábito y día) |

Las migraciones están en [`supabase/migrations`](supabase/migrations).

## Automatización con n8n

Los dos workflows están exportados en la carpeta [`n8n/`](n8n) y se pueden importar en cualquier instancia de n8n (no incluyen credenciales).

### 1. Registro de hábitos — [`n8n/01-registro-habitos.json`](n8n/01-registro-habitos.json)

![Workflow de registro en n8n](docs/n8n-registro.png)

1. Al completar un hábito, la app envía un `POST` al webhook de n8n con este cuerpo:

   ```json
   {
     "event": "habit.completed",
     "user_id": "<uuid>",
     "data": {
       "habit_id": "<uuid>",
       "habit_name": "Estudio",
       "log_date": "2026-12-01"
     },
     "sent_at": "2026-12-01T23:19:31Z"
   }
   ```

2. El nodo **Normalizar datos** ordena los campos.
3. El nodo **Guardar en Google Sheets** agrega una fila con estas columnas, que deben existir como encabezados en la fila 1: `fecha_registro`, `habit_id`, `user_id`, `evento`, `enviado_en`, `habit_name`.

![Hoja de Google Sheets con los registros](docs/google-sheet.png)

### 2. Reporte semanal por mail — [`n8n/02-reporte-semanal.json`](n8n/02-reporte-semanal.json)

![Workflow del reporte semanal en n8n](docs/n8n-reporte.png)

1. **Cada lunes 9:00** (hora de Buenos Aires) se dispara el flujo.
2. **Leer registros** trae las filas de la hoja.
3. **Armar reporte** toma los últimos 7 días, cuenta los hábitos completados, los días con actividad y el hábito más constante, y genera el mail en HTML.
4. **Enviar mail** lo manda con Gmail.

![Mail del resumen semanal](docs/mail-reporte.png)

Para usarlo: importá el JSON, elegí tu credencial de Google y tu hoja en **Leer registros**, conectá tu cuenta de Gmail en **Enviar mail** y reemplazá `TU_MAIL@gmail.com` por tu dirección.

### Endpoint de entrada (opcional)

La app también expone `POST /api/public/n8n-webhook`, protegido con firma HMAC-SHA256 en el header `X-Signature`, para que n8n pueda escribir en la app. Eventos soportados: `habit.log` (registra un hábito completado) y `ping` (diagnóstico).

## Cómo correrlo

Necesitás Node.js (versión LTS reciente) y un proyecto de Supabase. La API key de Gemini y n8n son opcionales: sin `N8N_TRIGGER_URL` la app simplemente no envía eventos.

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Maxi2626/TrackHabits.git
   cd TrackHabits
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Crear un proyecto en [Supabase](https://supabase.com) y aplicar las migraciones de `supabase/migrations`.

4. Definir las variables de entorno:

   | Variable | Para qué sirve |
   | --- | --- |
   | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | Conexión de Supabase desde el navegador |
   | `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` | Conexión de Supabase desde el servidor |
   | `SUPABASE_SERVICE_ROLE_KEY` | Operaciones de servidor (endpoint de n8n). **No exponer nunca en el navegador.** |
   | `GEMINI_API_KEY` | Asistente con IA |
   | `N8N_TRIGGER_URL` | URL de producción del webhook de n8n |
   | `N8N_WEBHOOK_SECRET` | Secreto para firmar y validar el endpoint de entrada |

5. Iniciar la app:

   ```bash
   npm run dev
   ```

   La terminal muestra la dirección local (normalmente `http://localhost:5173`).

Otros comandos: `npm run build`, `npm run preview`, `npm run lint`, `npm run format`.

## Estructura del proyecto

```text
src/
├── routes/          # Pantallas (inicio, hábitos, estadísticas, asistente, perfil) y endpoint de n8n
├── components/      # Componentes de interfaz (dashboard, estadísticas, shadcn/ui)
├── lib/             # Acceso a datos (habits-api), server functions (n8n, asistente)
└── integrations/    # Cliente y middleware de Supabase
supabase/migrations/ # Esquema de la base de datos
n8n/                 # Workflows exportados
```

## Próximos pasos

- Conectar Estadísticas y Perfil a datos reales.
- Recordatorios inteligentes basados en patrones de uso.
- Integración con Google Calendar y notificaciones push.
- Sistema de logros y recompensas.
- Aplicación móvil.

## Autores

- **Maximiliano Pilla** — [@Maxi2626](https://github.com/Maxi2626)
- **Martin Arevalo** — [@martinarevalo764-droid](https://github.com/martinarevalo764-droid)
