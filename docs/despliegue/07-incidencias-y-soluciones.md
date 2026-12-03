# 07. Incidencias y soluciones

## Conectividad con Supabase

- **Problema:** la red universitaria dificultó la conexión a Supabase PostgreSQL.
- **Solución:** se utilizó una conexión por datos móviles para completar la configuración y migraciones.
- **Lección:** antes de cambiar configuración del servidor, distinguir problemas de red local, restricciones IPv4/IPv6, pooler y estado del proyecto.

## Proyecto Supabase pausado

- **Problema:** el primer intento de conexión desde el backend desplegado falló.
- **Causa identificada:** el proyecto Supabase estaba pausado.
- **Solución:** se reactivó el proyecto y la conexión funcionó. Ante errores de conexión, comprobar primero estado, credenciales y disponibilidad antes de cambiar código o repetir migraciones.

## Construcción de imagen

- **Problema:** el primer build Docker local se canceló durante `npm ci`.
- **Solución:** se reintentó y completó. La imagen multietapa reduce contenido runtime y evita incluir dependencias de desarrollo.

## Vulnerabilidades de frontend

- **Problema:** una auditoría reportó vulnerabilidades transitivas, incluidas dependencias de producción y desarrollo.
- **Solución:** se aplicó `npm audit fix` sin `--force` dentro de `frontend/`, se actualizaron las dependencias del lockfile, las auditorías completa y de producción quedaron en cero y el build pasó.
- **Pendiente relacionado:** el lint detectó un error de React Hooks en `App.jsx:254`; es independiente de las vulnerabilidades y debe corregirse si el flujo de entrega exige lint limpio.

## Primer probe en pruebas Docker

- **Problema:** un primer probe temporal de identidad PostgreSQL falló antes de migrar.
- **Causa:** consulta SQL del harness con quoting incorrecto al leer `server_version_num`.
- **Solución:** se corrigió únicamente el harness temporal; se verificó la identidad desde la red antes de continuar. Después se aplicaron migraciones al PostgreSQL temporal y las 23 comprobaciones pasaron. No se ejecutaron migraciones ni escrituras en producción.

## Contraseña visible de cuenta de prueba

Una contraseña de cuenta de paciente de prueba quedó visible durante una operación manual anterior. Debe rotarse mediante procedimiento autorizado y no volver a transmitirse por chat, historial de comandos, logs o documentación. Consultar [operación y mantenimiento](08-operacion-y-mantenimiento.md).
