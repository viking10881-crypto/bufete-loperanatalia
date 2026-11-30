import { Briefcase, HeartHandshake, MessagesSquare, ScrollText } from 'lucide-react'

export const SERVICE_ICONS = {
  fam: HeartHandshake,
  lab: Briefcase,
  civ: ScrollText,
  con: MessagesSquare,
}

export function serviceIcon(id) {
  return SERVICE_ICONS[id] || ScrollText
}
