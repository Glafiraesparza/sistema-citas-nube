# 04. Firebase Hosting

## Frontend publicado

El frontend React/Vite se publicó correctamente mediante Firebase Hosting:

- Proyecto Firebase: `sistema-agenda-citas` (reutiliza el proyecto Google Cloud indicado por el equipo).
- Sitio y URL: `https://sistema-agenda-citas.web.app`.
- Salida de Vite: `frontend/dist`.
- Configuración raíz: `firebase.json` y `.firebaserc`.

`firebase.json` configura Hosting como SPA: excluye archivos ocultos y `node_modules`, y reescribe las rutas a `index.html`.

## API y entornos

El cliente centraliza su URL en `frontend/src/config/api.js` mediante `VITE_API_BASE_URL`:

- Desarrollo: `http://localhost:3000/api`.
- Producción: `https://sistema-citas-backend-513829300561.us-east5.run.app/api`.

Vite integra variables `VITE_*` dentro del JavaScript generado. Solo se deben incluir valores públicos: nunca contraseñas, tokens privados, `DATABASE_URL`, claves de Secret Manager ni credenciales Firebase. Los archivos de entorno frontend versionados contienen exclusivamente las URLs públicas de API; las variantes locales/privadas permanecen ignoradas.

## Compilación y publicación

La compilación `npm run build` desde `frontend/` se completó correctamente y se informó que usa la URL de Cloud Run, no localhost. El bundle se publicó en Hosting. Antes de futuras publicaciones:

1. Revisar rama y cambios; ejecutar `npm ci` si corresponde al flujo de entrega.
2. Confirmar `VITE_API_BASE_URL` del build de producción y ejecutar `npm run build`.
3. Revisar `frontend/dist` para confirmar URL de producción y ausencia de referencias privadas.
4. Verificar reglas SPA y destino Firebase antes de desplegar solo Hosting.
5. Probar carga, recarga de rutas, login, llamadas HTTPS a Cloud Run y CORS desde el navegador.

El frontend es estático y no requiere Firebase SDK para servirse en Hosting. El origen Firebase debe permanecer configurado en `FRONTEND_URL` del backend.
