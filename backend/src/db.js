import { JSONFilePreset } from 'lowdb/node'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbFile = process.env.DB_FILE ? path.resolve(process.env.DB_FILE) : path.join(__dirname, '..', 'data.json')

const defaultData = {
  appointments: [],
  clients: [],
  payments: [],
  documents: [],
}

export const db = await JSONFilePreset(dbFile, defaultData)
