# Despliegue y operación

Documentación final del **Sistema de Agenda y Citas para un Consultorio Médico General**, desarrollado para la materia Tecnologías Informáticas en la Nube.

## Arquitectura desplegada

| Componente | Tecnología/servicio | Ubicación o recurso |
|---|---|---|
| Frontend SPA | React, Vite, Bootstrap; Firebase Hosting | `https://sistema-agenda-citas.web.app` |
| API | Node.js, Express, Docker; Cloud Run | `sistema-citas-backend`, `us-east5` |
| Construcción | Google Cloud Build | Proyecto `sistema-agenda-citas` |
| Imágenes | Artifact Registry | `sistema-citas-repo` |
| Secretos | Google Secret Manager | `database-url`, `jwt-secret` |
| Datos | Supabase PostgreSQL, Prisma 7 | AWS `us-east-2`, Session Pooler |

## Documentos

1. [Preparación del backend](01-preparacion-backend.md)
2. [Supabase y PostgreSQL](02-supabase.md)
3. [Google Cloud Run](03-cloud-run.md)
4. [Firebase Hosting](04-firebase-hosting.md)
5. [Arquitectura](05-arquitectura.md)
6. [Pruebas y seguridad](06-pruebas-y-seguridad.md)
7. [Incidencias y soluciones](07-incidencias-y-soluciones.md)
8. [Operación y mantenimiento](08-operacion-y-mantenimiento.md)
9. [Resultados y conclusiones](09-resultados-y-conclusiones.md)

## Convenciones y seguridad

- **Implementado/reportado:** resultado proporcionado por el equipo o registrado en la historia del proyecto.
- **Verificado localmente:** comprobación ejecutada en código, build o entorno local/aislado; no equivale por sí misma a verificar una configuración cloud en vivo.
- **Pendiente de consola:** dato que solo puede confirmarse con acceso autorizado a Google Cloud, Firebase o Supabase.

No publicar contraseñas, JWT, cadenas de conexión, valores de secretos, datos personales ni capturas que los contengan. Los nombres de recursos y las URL públicas no son secretos, pero los permisos y configuración de cada cuenta deben tratarse con acceso controlado.
