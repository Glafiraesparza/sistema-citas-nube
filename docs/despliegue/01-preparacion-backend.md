# 01. Preparación del backend

## Componentes

El backend es una API REST Node.js/Express. Prisma 7 usa `@prisma/adapter-pg` para conectar con PostgreSQL. El cliente se genera durante la construcción de la imagen Docker.

- `backend/Dockerfile`: construcción multietapa basada en Node 22; genera Prisma Client, instala solo dependencias runtime en la imagen final y ejecuta con el usuario no privilegiado `node`.
- `backend/prisma/schema.prisma`: modelos `Usuario`, `Paciente`, `Medico`, `Horario` y `Cita`.
- `backend/prisma7.config.ts`: configura schema y migraciones; Prisma CLI prefiere `DIRECT_URL`.
- `backend/src/lib/prisma.js`: crea un cliente Prisma singleton mediante el adaptador PostgreSQL y limita conexiones mediante `PG_POOL_MAX` (predeterminado 5).
- `backend/src/app.js`: configura CORS, rutas, endpoints de salud y escucha en `PORT` sobre `0.0.0.0`.

## Variables de entorno

| Variable | Propósito |
|---|---|
| `PORT` | Puerto HTTP; Cloud Run lo inyecta. |
| `NODE_ENV` | `production` en el servicio desplegado. |
| `FRONTEND_URL` | Origen Firebase permitido por CORS, sin rutas ni barra final. |
| `DATABASE_URL` | Conexión PostgreSQL de runtime. |
| `DIRECT_URL` | Conexión separada para Prisma CLI y migraciones. No se requiere en el proceso web una vez aplicadas las migraciones. |
| `PG_POOL_MAX` | Máximo de conexiones PostgreSQL por instancia; desplegado con valor 5. |
| `JWT_SECRET` | Secreto de firma/verificación JWT; gestionado fuera del código. |

`backend/.env.example` documenta nombres de variables, no valores de producción. Los archivos `.env` se excluyen del control de versiones y del contexto de Docker. En Cloud Run, `DATABASE_URL` y `JWT_SECRET` se referencian desde Secret Manager.

## CORS y salud

En producción se permite el origen definido por `FRONTEND_URL`. Los orígenes localhost solo se habilitan fuera de `NODE_ENV=production`. CORS controla qué orígenes de navegador pueden leer respuestas; no sustituye autenticación ni autorización.

- `GET /api/health`: comprueba que Express responde.
- `GET /api/health/database`: ejecuta `SELECT 1` mediante Prisma y comprueba conectividad con PostgreSQL. Devuelve un estado genérico; no debe revelar configuración ni datos.

## Validación y estado

El build Docker local y la compilación frontend se completaron. Cloud Run fue desplegado y se informó conexión exitosa después de reactivar el proyecto Supabase que estaba pausado. La prueba local de `/api/health` solo prueba el servidor; para conocer el estado actual de producción, consultar Cloud Run y `/api/health/database` mediante el procedimiento operativo autorizado.

El backend no tiene una suite automatizada configurada en `npm test`; el script existente es un marcador. Las pruebas de integración locales de autorización/privacidad se ejecutaron contra una base temporal aislada y se documentan en [pruebas y seguridad](06-pruebas-y-seguridad.md).
