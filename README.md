# Sistema de Agenda y Citas para un Consultorio Médico General

Proyecto académico de **Tecnologías Informáticas en la Nube** para gestionar la agenda de un consultorio médico. La aplicación separa la interfaz web, la API y la persistencia, y utiliza servicios administrados de Google Cloud, Firebase y Supabase.

## Funcionalidades

- Registro e inicio de sesión de usuarios con contraseña almacenada mediante bcrypt y autenticación con JWT.
- Roles `ADMIN` y `PACIENTE`; el registro público asigna el rol de paciente.
- Administración de médicos, horarios y perfiles de pacientes.
- Consulta, creación y gestión de citas, con controles de acceso para que el paciente opere sobre sus propios datos.
- Interfaz web React para autenticación y gestión de la agenda.

## Tecnologías

| Capa | Tecnologías |
|---|---|
| Frontend | React, Vite, Bootstrap |
| API | Node.js, Express |
| Datos | Prisma 7, `@prisma/adapter-pg`, PostgreSQL |
| Identidad | bcrypt, JSON Web Tokens (JWT) |
| Infraestructura | Docker, Google Cloud Build, Artifact Registry, Secret Manager, Cloud Run |
| Hosting web | Firebase Hosting |
| Base de datos administrada | Supabase PostgreSQL |

## Arquitectura y enlaces

El navegador carga la SPA desde [Firebase Hosting](https://sistema-agenda-citas.web.app) y consume la API HTTPS de [Cloud Run](https://sistema-citas-backend-513829300561.us-east5.run.app). La API valida JWT y permisos, usa Prisma para acceder a Supabase PostgreSQL y obtiene sus secretos desde Secret Manager.

- Google Cloud: proyecto `sistema-agenda-citas`, región `us-east5`, servicio `sistema-citas-backend` y repositorio Artifact Registry `sistema-citas-repo`.
- Supabase: región AWS `us-east-2`; conexión Session Pooler.
- Código fuente: [Glafiraesparza/sistema-citas-nube](https://github.com/Glafiraesparza/sistema-citas-nube), rama `redesign-ui`.
- Documentación: [índice de despliegue](docs/despliegue/README.md).

## Ejecución local

Se requiere Node.js compatible con el proyecto y PostgreSQL de desarrollo. No reutilices secretos de producción.

1. Instala las dependencias desde `backend/` y `frontend/` con el gestor npm.
2. Prepara variables locales a partir de `backend/.env.example`: `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `FRONTEND_URL`, `NODE_ENV` y `PG_POOL_MAX`. Utiliza exclusivamente una base local o temporal.
3. Desde `backend/`, genera el cliente Prisma y aplica las migraciones a la base local ya verificada; luego inicia Express con `npm start`.
4. Desde `frontend/`, ejecuta `npm run dev`. La configuración de desarrollo utiliza `http://localhost:3000/api`.
5. Para validar el bundle de producción, ejecuta `npm run build` en `frontend/`; Vite genera `frontend/dist`.

Los valores secretos no deben incluirse en Git, comandos guardados, capturas ni documentación. La URL `VITE_API_BASE_URL` es configuración pública del cliente y nunca debe contener credenciales.

## Estado

El despliegue en Firebase Hosting y Cloud Run, la conexión de producción a Supabase, las pruebas funcionales y las pruebas aisladas de autorización y privacidad fueron reportados como exitosos. La documentación de [resultados y conclusiones](docs/despliegue/09-resultados-y-conclusiones.md) distingue resultados reportados de aspectos de operación que requieren verificación en las consolas cloud.
