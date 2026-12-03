# 08. Operación y mantenimiento

## Publicación y cambios

### Backend

1. Revisar rama, diferencias, dependencias y migraciones.
2. Construir con Cloud Build y publicar una etiqueta inmutable en `sistema-citas-repo`.
3. Confirmar el proyecto, región `us-east5`, servicio, identidad runtime, presupuesto y referencias a secretos.
4. Desplegar una revisión de Cloud Run con configuración aprobada. No colocar valores secretos en argumentos, historial o archivos de trabajo.
5. Observar tráfico, logs, errores, CPU/memoria, latencia, instancias y conexiones.
6. Comprobar `/api/health` y `/api/health/database`. Tener un plan de reversión a la revisión anterior.

Las migraciones se ejecutan como un paso separado y revisado, no al arrancar cada instancia. Verificar destino, estado, respaldo y compatibilidad antes de aplicar cambios.

### Frontend

Compilar desde `frontend/` con el `VITE_API_BASE_URL` de producción, revisar `frontend/dist` y desplegar únicamente el sitio Firebase autorizado. Después verificar rutas SPA, login, llamadas HTTPS, CORS y que el bundle no contenga secretos ni URL localhost como API.

## Secretos, IAM y cuentas

- Mantener `DATABASE_URL` y `JWT_SECRET` en Secret Manager y referenciarlos por nombre/versión.
- Conceder `secretAccessor` a la identidad runtime únicamente sobre cada secreto necesario; no conceder acceso amplio a usuarios o a Cloud Build.
- Rotar secretos de forma coordinada. La rotación de `JWT_SECRET` invalida todos los tokens existentes; actualizar todas las instancias activas y planear reautenticación.
- Revisar periódicamente cuenta de servicio, bindings IAM, revisiones Cloud Run y versiones de secretos. No usar cuentas personales para el runtime.
- Para la contraseña expuesta de una cuenta paciente de prueba: identificar inequívocamente el usuario, generar el hash bcrypt en un canal seguro y actualizar exclusivamente el campo de contraseña de ese usuario mediante un procedimiento de mantenimiento revisado. Confirmar una sola fila afectada y login con nueva contraseña; no tocar perfiles/citas. No añadir una ruta de cambio insegura ni imprimir contraseña/hash. Como la API actual no incluye restablecimiento de contraseña, el cambio debe efectuarse con acceso administrativo autorizado a la base o una herramienta temporal revisada y luego eliminada.

## Monitoreo y costos

La configuración reportada mantiene Cloud Run en 1 vCPU, 512 MiB, min 0, max 2, concurrencia 10, timeout 60 s; pool de hasta 5 conexiones por instancia. Vigilar cold starts, errores, latencia y límites de conexiones PostgreSQL. Ajustar límites solo con métricas y verificando capacidad de Supabase.

El presupuesto creado es de **50 MXN por mes**, con alertas al **50 %, 90 % y 100 %**. Es una herramienta de alerta, no un tope de gasto. Revisar facturación y cargos de Cloud Run, Cloud Build, Artifact Registry, Secret Manager, transferencia/egreso y Supabase.

## Respaldos y continuidad

Confirmar en Supabase plan, retención, frecuencia, PITR y procedimiento real de restauración; no asumir que la cuenta tiene una política específica. Mantener respaldos antes de migraciones y validar periódicamente una restauración en un entorno separado. Registrar responsable, fecha, alcance y resultado sin incluir datos personales en evidencias académicas.

## Mantenimiento periódico

- Revisar dependencias y alertas de seguridad; actualizar de forma compatible y ejecutar build, audit, lint y pruebas.
- Revisar expiración y mínimo privilegio de secretos, roles IAM y cuentas de servicio.
- Revisar costos, presupuesto, cuotas, capacidad de pool y estado de Supabase.
- Verificar endpoints de salud y autenticación, revisar logs sin tokens/credenciales y comprobar origen CORS.
- Documentar cambios, migraciones y procedimiento de reversión.
