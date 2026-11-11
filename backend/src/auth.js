import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET es obligatorio en producción')
}
// Solo para desarrollo local: evita que falte la variable al correr `npm run dev` sin configurar nada.
const SECRET = JWT_SECRET || 'dev-only-insecure-secret-do-not-use-in-production'

const TOKEN_TTL = '12h'

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: TOKEN_TTL })
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET)
}

export function hashPassword(password) {
  return bcrypt.hash(password, 12)
}

export function comparePassword(password, hash) {
  return bcrypt.compare(password, hash)
}

function extractToken(req) {
  const header = req.headers.authorization
  if (header?.startsWith('Bearer ')) return header.slice(7)
  if (typeof req.query.token === 'string') return req.query.token
  return null
}

function authenticate(req, res, next) {
  const token = extractToken(req)
  if (!token) return res.status(401).json({ error: 'No autenticado' })
  try {
    req.user = verifyToken(token)
    next()
  } catch {
    res.status(401).json({ error: 'Sesión inválida o expirada' })
  }
}

export function requireAdmin(req, res, next) {
  authenticate(req, res, () => {
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Acceso restringido' })
    next()
  })
}

export function requireClient(req, res, next) {
  authenticate(req, res, () => {
    if (req.user.role !== 'client') return res.status(403).json({ error: 'Acceso restringido' })
    next()
  })
}

// Permite admin (sin restricción) o cliente (solo sobre sus propios datos, identificados por email).
export function requireAdminOrSelf(getEmail) {
  return (req, res, next) => {
    authenticate(req, res, () => {
      if (req.user.role === 'admin') return next()
      if (req.user.role === 'client' && getEmail(req) === req.user.email) return next()
      return res.status(403).json({ error: 'Acceso restringido' })
    })
  }
}
