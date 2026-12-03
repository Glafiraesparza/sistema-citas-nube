# 06. Pruebas y seguridad

## Resultados reportados

| Área | Resultado |
|---|---|
| Acceso administrativo y autenticación | 13 comprobaciones exitosas. |
| Acceso de paciente y autenticación | 26 comprobaciones exitosas. |
| Casos inicialmente sin datos de prueba | 3 comprobaciones omitidas, no fallidas. |
| Autorización y privacidad aisladas | 23 comprobaciones exitosas en PostgreSQL temporal Docker. |
| Pruebas funcionales en navegador | Se reportaron exitosas; entre ellas el inicio de sesión. |

Las 23 comprobaciones locales incluyeron las nueve operaciones administrativas rechazadas para PACIENTE, aislamiento de perfiles y citas, acceso de ADMIN y verificación de integridad. Se usó un PostgreSQL 16 temporal; se verificaron destino y loopback antes de migrar. La limpieza de contenedores, red, volumen e imagen temporales se confirmó. No se contactaron servicios de producción durante ese conjunto de integración.

## Controles de aplicación observados

- bcrypt almacena hashes de contraseñas y `bcrypt.compare` valida el login.
- JWT se firma con `JWT_SECRET`, expira en dos horas y el middleware verifica firma/expiración.
- El rol por defecto y el registro público son `PACIENTE`; operaciones CRUD administrativas de médicos, horarios y pacientes requieren `ADMIN`.
- Las rutas de citas y perfiles autentican al usuario y las pruebas aisladas confirmaron rechazo de acceso cruzado entre pacientes.
- Secretos y cadenas de conexión no se imprimen ni deben versionarse. Las reglas Git excluyen entornos privados.

## Dependencias y lint

Antes del despliegue, las dependencias frontend se actualizaron sin `--force`. `npm audit` y `npm audit --omit=dev` reportaron **cero vulnerabilidades** después de la corrección. La compilación de producción pasó con Vite 8.4.1.

La última ejecución local de `npm run lint` en `frontend/` reportó un error en `frontend/src/App.jsx:254` (`react-hooks/set-state-in-effect`) por invocar `refrescarPanel()` desde un efecto. Se registró previamente y no se corrigió en esa fase. Resolverlo si el lint es requisito de CI/entrega; no se deben ocultar errores de lint al publicar.

## Límites de evidencia

Los resultados funcionales y de producción son los reportados durante el proyecto; no se repitieron aquí. Las pruebas Docker son evidencia del comportamiento local con fixtures, no equivalen a una nueva prueba de Cloud Run. La configuración actual de IAM, versiones de Secret Manager, TLS de runtime y estado operativo deben verificarse en las consolas autorizadas.

La contraseña de una cuenta paciente de prueba fue expuesta durante una operación anterior. Antes de cerrar o reutilizar esa cuenta, rotar la contraseña mediante un procedimiento controlado; no incluirla en documentación ni invalidar globalmente JWT salvo necesidad. Ver [operación y mantenimiento](08-operacion-y-mantenimiento.md).
