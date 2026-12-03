# 05. Arquitectura del sistema

## Vista lógica

```text
┌─────────────────────────────┐
│ Navegador del usuario       │
│ React + Vite + Bootstrap    │
└──────────────┬──────────────┘
               │ HTTPS: SPA y recursos estáticos
               ▼
┌─────────────────────────────┐
│ Firebase Hosting            │
│ sistema-agenda-citas.web.app│
└──────────────┬──────────────┘
               │ HTTPS /api, Authorization: Bearer JWT
               ▼
┌─────────────────────────────┐       ┌─────────────────────────┐
│ Google Cloud Run            │──────▶│ Secret Manager          │
│ Node.js + Express + Prisma  │       │ database-url, jwt-secret│
└──────────────┬──────────────┘       └─────────────────────────┘
               │ TLS / PostgreSQL, Session Pooler :5432
               ▼
┌─────────────────────────────┐
│ Supabase PostgreSQL         │
│ AWS us-east-2               │
└─────────────────────────────┘
```

## Componentes y responsabilidades

- **Firebase Hosting:** entrega el bundle estático y el fallback SPA de rutas.
- **Frontend:** gestiona la interacción del usuario, conserva el estado de sesión en el cliente y llama a la API usando la URL de entorno de build.
- **Cloud Run:** ejecuta contenedores Express y escala entre 0 y 2 instancias según la configuración reportada.
- **Cloud Build y Artifact Registry:** construyen y almacenan la imagen versionada del backend.
- **Secret Manager:** provee la cadena de conexión PostgreSQL y la clave JWT al runtime por referencias de secreto.
- **Supabase PostgreSQL:** almacena usuarios, perfiles de paciente, médicos, horarios y citas.
- **Prisma 7 y adaptador PostgreSQL:** mapean modelos y consultas, mantienen migraciones versionadas y utilizan el pool `pg`.

## Flujo de datos y seguridad

1. El usuario abre el frontend servido por Firebase Hosting.
2. El cliente envía solicitudes HTTPS al backend Cloud Run; el login transmite sus credenciales en el cuerpo de la solicitud.
3. Express valida la solicitud, bcrypt compara contraseñas y JWT firma las sesiones con expiración de dos horas.
4. El middleware verifica JWT y asocia su identidad/rol a la solicitud. Los cambios administrativos requieren rol `ADMIN`; las consultas de paciente se limitan a datos propios.
5. Prisma consulta o actualiza PostgreSQL mediante Session Pooler con configuración TLS.
6. El servicio obtiene secretos de Secret Manager usando su identidad de runtime.

CORS permite el origen Firebase configurado, pero no sustituye controles de acceso del servidor. La seguridad no debe depender de que el frontend oculte botones.

## Configuración importante

Cloud Run: `us-east5`, 1 vCPU, 512 MiB, mínimo 0, máximo 2 instancias, concurrencia 10, timeout 60 s. Pool PostgreSQL: máximo 5 conexiones por instancia. Supabase: AWS `us-east-2`, Session Pooler por 5432. Estos valores son la configuración reportada; revisar capacidad y costos al cambiar carga o escalado.
