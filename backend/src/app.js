import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import fs from 'fs'
import { router } from './routes.js'
import { authRouter } from './authRoutes.js'
import { uploadsDir } from './uploadsDir.js'

if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true })

const app = express()
app.set('trust proxy', 1)
app.use(helmet())

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean)

app.use(cors({
  origin(origin, callback) {
    // Permite herramientas sin navegador y desarrollo local. En producción,
    // CORS_ORIGIN limita las solicitudes web al dominio de Vercel.
    if (!origin || !allowedOrigins.length || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
      return callback(null, true)
    }
    return callback(new Error('Origen no permitido por CORS'))
  },
}))
app.use(express.json({ limit: '1mb' }))

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
})
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: true,
  legacyHeaders: false,
})

app.use('/api/auth', authLimiter, authRouter)
app.use('/api', apiLimiter, router)

app.get('/', (req, res) => res.json({ service: 'API Bufete Lopera Natalia', status: 'ok' }))
app.get('/health', (req, res) => res.json({ status: 'ok' }))

export { app }
