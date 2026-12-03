# 09. Resultados y conclusiones

## Resultados

El proyecto implementó y publicó una aplicación web de agenda médica con frontend en Firebase Hosting, API Node.js/Express en Cloud Run y PostgreSQL administrado en Supabase. Prisma 7 gestiona el esquema; Docker y Cloud Build producen la imagen; Artifact Registry la almacena y Secret Manager provee secretos al runtime.

Se reportó una configuración de Cloud Run de 1 vCPU, 512 MiB, mínimo 0 y máximo 2 instancias, concurrencia 10 y timeout de 60 segundos. Supabase se conectó mediante Session Pooler en puerto 5432 y las dos migraciones existentes se aplicaron correctamente. El frontend se compiló y publicó con una API centralizada por `VITE_API_BASE_URL`.

Las auditorías frontend completa y de producción quedaron con cero vulnerabilidades reportadas tras actualizar dependencias. Se completaron 13 comprobaciones de autenticación/acceso administrativo y 26 de acceso de paciente; tres casos fueron inicialmente omitidos por falta de datos de prueba. En integración aislada, 23 comprobaciones de autorización, privacidad e integridad pasaron usando PostgreSQL temporal. Se reportaron también pruebas funcionales exitosas desde el navegador.

## Limitaciones y asuntos de cierre

- Tres comprobaciones iniciales quedaron omitidas; no deben presentarse como exitosas.
- El lint del frontend actualmente reporta un error en `App.jsx:254` relacionado con `react-hooks/set-state-in-effect`. Corregirlo si la rúbrica o CI requiere lint limpio.
- La verificación TLS 1.3 con CA de Supabase se reportó localmente; el handshake actual desde Cloud Run debe confirmarse por separado.
- Los bindings IAM, identidad efectiva de runtime, versiones activas de secretos y política actual de respaldos requieren revisión en las consolas cloud autorizadas.
- La API no ofrece flujo de restablecimiento de contraseña. Rotar la contraseña expuesta de la cuenta paciente de prueba sin modificar sus registros antes de reutilizar/cerrar esa cuenta.
- La configuración y servicios cloud pueden cambiar; este documento describe la configuración reportada para la entrega y no sustituye revisión operativa en vivo.

## Conclusión

El sistema demuestra integración de tecnologías de nube para entregar una aplicación web de tres capas con control de acceso y persistencia administrada. Las pruebas aisladas verificaron que el rol de paciente no ejecuta operaciones administrativas y no accede a perfiles o citas de otros pacientes; las pruebas también verificaron la integridad de los datos denegados.

Para priorizar el cierre académico, conservar la evidencia sin secretos, atender la rotación de la credencial expuesta y resolver el lint si es requisito de entrega. Los cambios operativos de producción deben realizarse únicamente con autorización, respaldo, comprobación del destino y plan de reversión.
