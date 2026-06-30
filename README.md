# TrackHabits

## Descripción

TrackHabits es una aplicación web diseñada para ayudar a los usuarios a registrar, visualizar y mejorar sus hábitos diarios. Permite crear hábitos personalizados, realizar un seguimiento constante de su cumplimiento y analizar el progreso a través de estadísticas claras y visuales.

Además de su funcionalidad principal, TrackHabits incorpora automatizaciones mediante n8n, lo que permite ejecutar acciones de forma automática cuando ocurre un evento dentro de la aplicación, como por ejemplo cuando un usuario completa un hábito. Esto habilita flujos de trabajo externos, como el registro de datos en hojas de cálculo, el envío de notificaciones o la integración con otros servicios.

## Características

- Registro e inicio de sesión de usuarios.
- Dashboard con información del usuario.
- Gestión de hábitos diarios.
- Seguimiento del progreso.
- Estadísticas y visualización del rendimiento.
- Automatizaciones mediante n8n.
- Integración con IA para futuras funcionalidades.

## Tecnologías utilizadas

- React
- Vite
- TypeScript
- Tailwind CSS
- Node.js
- n8n
- SMTP (envío de correos)
- Git y GitHub

## Arquitectura del proyecto

TrackHabits sigue una arquitectura desacoplada entre el frontend y los servicios externos:

- El frontend, desarrollado en React con Vite y TypeScript, se encarga de la interfaz de usuario y de la gestión del estado de la aplicación.
- La capa de backend gestiona la autenticación, la persistencia de datos y la lógica de negocio relacionada con los hábitos del usuario.
- Cuando ocurre un evento relevante, como la finalización de un hábito, la aplicación envía una solicitud HTTP (Webhook) hacia una instancia de n8n.
- n8n recibe el evento, procesa la información y ejecuta la automatización configurada, que puede incluir el registro de datos en una hoja de cálculo, el envío de un correo electrónico o la generación de una notificación.

Esta separación permite que la lógica de automatización evolucione de forma independiente del código principal de la aplicación, facilitando la incorporación de nuevas integraciones sin modificar el frontend ni el backend.

## Automatización

El flujo de automatización implementado en n8n sigue esta lógica:

1. El usuario completa un hábito desde la aplicación.
2. La aplicación envía un Webhook hacia la URL configurada de n8n, incluyendo información relevante del evento (identificador del usuario, identificador del hábito y fecha de registro).
3. n8n recibe el evento a través de un nodo Webhook y normaliza los datos recibidos.
4. n8n ejecuta la automatización configurada, que puede incluir:
   - Registrar la información en una hoja de cálculo (Google Sheets).


Este enfoque permite extender el comportamiento de la aplicación sin necesidad de modificar su código fuente, simplemente ajustando o ampliando el workflow dentro de n8n.

## Instalación

A continuación se detallan los pasos para ejecutar el proyecto de forma local.

1. Clonar el repositorio:

```bash
git clone https://github.com/usuario/trackhabits.git
cd trackhabits
```

2. Instalar las dependencias:

```bash
npm install
```

3. Configurar las variables de entorno (ver sección correspondiente).

4. Ejecutar el backend, en caso de contar con un servidor independiente:

```bash
npm run server
```

5. Ejecutar el frontend:

```bash
npm run dev
```

6. Iniciar n8n, ya sea de forma local o mediante una instancia en la nube:

```bash
npx n8n
```

7. Acceder a la aplicación desde el navegador en la siguiente dirección:

```
http://localhost:5173
```

## Futuras mejoras

- Recordatorios inteligentes basados en patrones de uso.
- Integración con Google Calendar.
- Notificaciones push.
- Sistema de gamificación con logros y recompensas.
- Recomendaciones personalizadas mediante inteligencia artificial.
- Desarrollo de una aplicación móvil.

## Autor

Pilla Maximiliano
Martin Arevalo

[Perfiles de GitHub](https://github.com/Maxi2626)(https://github.com/martinarevalo764-droid)
