import { format, parseISO, isValid } from 'date-fns'
import { es } from 'date-fns/locale'

export function formatCOP(value) {
  return `$${Number(value || 0).toLocaleString('es-CO')} COP`
}

/** "2026-07-28" -> "28 jul 2026" (primera letra en mayúscula). Devuelve el texto original si no es una fecha válida. */
export function formatDate(value, pattern = 'd MMM yyyy') {
  if (!value) return ''
  const date = value instanceof Date ? value : parseISO(value)
  if (!isValid(date)) return String(value)
  const text = format(date, pattern, { locale: es })
  // Solo la primera letra: "Domingo 29 de noviembre", no "Domingo 29 De Noviembre".
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export function toISODate(date) {
  return format(date, 'yyyy-MM-dd')
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function formatKB(bytes) {
  return `${Math.max(1, Math.round((bytes || 0) / 1024))} KB`
}
