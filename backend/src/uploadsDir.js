import path from 'path'
import { fileURLToPath } from 'url'

// Módulo aislado (sin importar app.js ni routes.js) para que ambos puedan
// usar la misma ruta sin crear una dependencia circular entre ellos.
export const uploadsDir = process.env.UPLOADS_DIR
  ? path.resolve(process.env.UPLOADS_DIR)
  : path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'uploads')
