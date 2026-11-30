import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Lleva la vista arriba al cambiar de ruta, o al ancla (#id) si la URL la trae. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}
