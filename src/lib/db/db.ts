import { JSONFilePreset } from 'lowdb/node'
import type { User } from '@/lib/user'
import path from 'path'
import fs from 'fs'

interface DBData {
  users: User[]
  embedTokens: Record<string, any>
}

// In production (Vercel), we'll use a static import of the JSON file
const isProduction = process.env.NODE_ENV === 'production'

let db: { data: DBData }

if (isProduction) {
  // In production, read the JSON file directly
  const jsonPath = path.join(process.cwd(), 'users.json')
  const jsonContent = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'))
  db = { data: jsonContent }
} else {
  // In development, use lowdb as before
  const defaultData: DBData = {
    users: [],
    embedTokens: {},
  }
  db = await JSONFilePreset<DBData>('users.json', defaultData)
}

export default db
