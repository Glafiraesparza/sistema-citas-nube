# 02. Supabase y PostgreSQL

## Configuración

La base de datos PostgreSQL administrada está en Supabase, región AWS `us-east-2`. Se utilizó **Session Pooler** por el puerto **5432**. La aplicación y Prisma CLI usan variables separadas:

- `DATABASE_URL`: conexión para el runtime del backend.
- `DIRECT_URL`: conexión seleccionada para operaciones Prisma/migraciones.

Las cadenas deben obtenerse desde el panel **Connect** de Supabase; no se copian en código, documentación ni comandos persistentes. Se mantiene la configuración de pool de `pg` acotada con `PG_POOL_MAX=5` por instancia; el total potencial depende también del máximo de instancias de Cloud Run.

## Esquema y migraciones

El esquema contiene `Usuario`, `Paciente`, `Medico`, `Horario` y `Cita`, con roles `ADMIN` y `PACIENTE`. Hay dos migraciones versionadas:

1. `20261001174526_initial`
2. `20261112141750_permitir_reutilizar_horarios_cancelados`

El equipo reportó ambas migraciones aplicadas correctamente a Supabase y el esquema actualizado. No se ejecutan migraciones automáticamente al iniciar el servicio. Para cualquier cambio futuro, revisar el SQL, confirmar destino y respaldos, y aplicar una migración aprobada como operación separada.

## Conectividad y TLS

Durante la configuración, la red universitaria presentó problemas para alcanzar PostgreSQL. Se resolvió realizando la operación de conexión con datos móviles. El primer intento del backend desplegado tampoco conectó porque el proyecto Supabase estaba pausado; al reactivarlo, la conexión funcionó.

Se reportó una verificación **local** de TLS 1.3 usando el certificado CA de Supabase (`backend/certs/supabase-ca.crt`). Esta evidencia local no prueba por sí sola el handshake ni la validación de certificado que realiza la instancia actual de Cloud Run. La cadena de producción debe exigir TLS y usar la CA/política recomendada por Supabase; verificar el resultado desde el runtime sin imprimir la URL ni credenciales.

El parser local de `pg-connection-string` ha tratado `sslmode=require` como alias de `verify-full` en la versión observada, con advertencia de cambio futuro de semántica. Preferir `sslmode=verify-full` explícito y revisar comportamiento de TLS al actualizar `pg` o su parser.

## Revisión segura

Antes de ejecutar Prisma CLI o migraciones:

1. Configurar explícitamente `DIRECT_URL` y `DATABASE_URL` para el destino aprobado.
2. Validar de forma no sensible que proyecto/base/región y modo TLS sean los esperados; nunca imprimir las cadenas.
3. Ejecutar `prisma migrate status` para conocer el estado. No usar `migrate reset` ni `db push` en producción.
4. Respaldar y coordinar una ventana de mantenimiento antes de cambios de esquema.

Para Cloud Run, revisar límites de conexiones, estado de pausa, región, TLS y el endpoint `/api/health/database`. La capacidad efectiva depende del plan de Supabase y del escalado de Cloud Run.
