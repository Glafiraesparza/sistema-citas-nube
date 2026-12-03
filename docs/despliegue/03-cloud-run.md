# 03. Google Cloud Run

## Recursos desplegados

Según la configuración y resultados reportados por el equipo:

| Recurso | Configuración |
|---|---|
| Proyecto Google Cloud | `sistema-agenda-citas` |
| Región | `us-east5` |
| Servicio | `sistema-citas-backend` |
| URL | `https://sistema-citas-backend-513829300561.us-east5.run.app` |
| Artifact Registry | `sistema-citas-repo` |
| Construcción | Google Cloud Build |
| Runtime | 1 vCPU, 512 MiB, mínimo 0, máximo 2 instancias, concurrencia 10, timeout 60 s |
| Pool PostgreSQL | `PG_POOL_MAX=5` |

El backend fue construido y desplegado. En el primer intento, la conexión a Supabase falló porque el proyecto estaba pausado; se reactivó y la conexión funcionó. Esta historia no sustituye una comprobación de salud actual.

## APIs, presupuesto y costos

Se habilitaron Cloud Run, Cloud Build, Artifact Registry y Secret Manager. Se creó un presupuesto mensual de **50 MXN** con alertas en **50 %, 90 % y 100 %**. Un presupuesto genera alertas y **no limita ni detiene automáticamente el gasto**. Revisar periódicamente facturación, egreso, almacenamiento de imágenes, Cloud Build, Cloud Run y cargos de Supabase.

La región de Cloud Run es `us-east5`; Supabase está en AWS `us-east-2`. Mida latencia real y verifique requisitos de conectividad antes de cambiar región o pooler.

## Identidades y secretos

Se creó una cuenta de servicio específica para el backend. Se reportó acceso individual a los secretos `database-url` y `jwt-secret` en Secret Manager. La recomendación es conceder `roles/secretmanager.secretAccessor` a la identidad runtime únicamente sobre los secretos necesarios; Cloud Build requiere permisos de escritura al repositorio de imágenes, no acceso amplio a secretos de runtime.

Los nombres anteriores y la concesión reportada no revelan valores secretos. No se verificaron desde este entorno los bindings IAM, la cuenta asignada a la revisión activa, versiones habilitadas ni política organizacional. Confírmelos en Google Cloud Console o mediante `gcloud` autorizado antes de cambios operativos.

## Configuración de despliegue

La imagen Docker es multietapa, instala dependencias de producción en runtime y ejecuta como usuario `node`. Cloud Build construye y publica la imagen en Artifact Registry. El despliegue reportado utiliza 1 vCPU, 512 MiB, escala de 0 a 2 instancias, concurrencia 10 y timeout de 60 segundos. `PG_POOL_MAX=5` limita cada pool; dos instancias implican un máximo nominal de 10 conexiones de aplicación, sin contar revisiones concurrentes ni otros clientes.

Variables del servicio:

- `NODE_ENV=production`, `PG_POOL_MAX=5` y `FRONTEND_URL=https://sistema-agenda-citas.web.app`.
- `DATABASE_URL` y `JWT_SECRET` se inyectan por referencias a Secret Manager.
- `PORT` lo establece Cloud Run.
- `DIRECT_URL` se reserva para tareas Prisma/migraciones y no se necesita en el proceso web.

Para una nueva publicación, actualizar tag y despliegue siguiendo revisión y autorización del equipo. No incluir secretos en argumentos de shell, historial, YAML versionado ni logs. Confirmar revisión activa, identidad, escala y secretos antes de enviar tráfico.

## Verificación y mantenimiento

Después de publicar, revisar logs y métricas de Cloud Run, `/api/health`, `/api/health/database`, errores, latencia, reinicios, instancias y conexiones PostgreSQL. CORS debe aceptar el origen exacto del frontend. La autenticación reside en Express; hacer público el endpoint de API no convierte sus rutas protegidas en públicas.
