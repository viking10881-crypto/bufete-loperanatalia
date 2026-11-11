# Despliegue de la demo

El repositorio contiene dos aplicaciones independientes:

- `frontend`: React + Vite, desplegado en Vercel.
- `backend`: Express, desplegado en Render.

## 1. Backend en Render

Conviene desplegar primero el backend porque su URL se necesita al configurar
el frontend.

1. En Render, selecciona **New > Blueprint** y conecta este repositorio.
2. Render detectará `render.yaml` y creará `bufete-lopera-natalia-api`.
3. Configura estas variables cuando Render las solicite:
   - `CORS_ORIGIN`: URL final de Vercel, por ejemplo
     `https://bufete-lopera-natalia.vercel.app`.
   - `PUBLIC_APP_URL`: la misma URL de Vercel.
   - `PUBLIC_API_URL`: URL del servicio de Render, por ejemplo
     `https://bufete-lopera-natalia-api.onrender.com`.
   - `JWT_SECRET`: **obligatoria, el servidor no arranca sin ella.** Generá una
     con `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.
   - `ADMIN_EMAIL`: el correo con el que la abogada entra al panel.
   - `ADMIN_PASSWORD_HASH`: el hash de su contraseña. Generálo localmente con
     `cd backend && npm run hash-password -- "la-contraseña-elegida"` y pegá
     el resultado (nunca la contraseña en texto plano).
   - `MP_WEBHOOK_SECRET`: solo si ya vas a usar Mercado Pago real (se obtiene
     en el panel de Mercado Pago, sección Webhooks). Sin esto, el webhook de
     pagos no puede verificar que la notificación sea legítima.
4. No configures `MP_ACCESS_TOKEN` para conservar el pago simulado de la demo.
5. Comprueba que `https://TU-SERVICIO.onrender.com/health` responda
   `{ "status": "ok" }`.

Si creas el servicio manualmente, utiliza:

- Root Directory: `backend`
- Build Command: `npm ci`
- Start Command: `npm start`
- Health Check Path: `/health`

## 2. Frontend en Vercel

1. Importa el mismo repositorio en Vercel.
2. En **Root Directory**, selecciona `frontend`.
3. Vercel detectará Vite. Los valores son:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Agrega la variable de entorno:
   - `VITE_API_URL`: URL de Render sin `/` al final, por ejemplo
     `https://bufete-lopera-natalia-api.onrender.com`.
5. Despliega el frontend.

`frontend/vercel.json` hace que las rutas de React funcionen también al
recargar páginas como `/admin/login` o `/portal/login`.

## 3. Ajuste final

Cuando Vercel entregue el dominio definitivo, vuelve a Render y confirma que
`CORS_ORIGIN` y `PUBLIC_APP_URL` tengan exactamente ese dominio. Guarda los
cambios para que Render vuelva a desplegar el servicio.

## Limitación de esta demo

La API usa `backend/data.json` y `backend/uploads`. En el plan gratuito de
Render esos cambios no son persistentes y pueden perderse al reiniciar o
desplegar de nuevo. Esto es aceptable para mostrar la demo; una versión de
producción debe usar base de datos y almacenamiento persistentes.
