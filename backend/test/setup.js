import os from 'os'
import path from 'path'
import bcrypt from 'bcryptjs'

const runId = `${process.pid}-${Math.random().toString(36).slice(2)}`
process.env.DB_FILE = path.join(os.tmpdir(), `bufete-test-${runId}.json`)
process.env.UPLOADS_DIR = path.join(os.tmpdir(), `bufete-test-uploads-${runId}`)
process.env.JWT_SECRET = 'test-secret'
process.env.ADMIN_EMAIL = 'admin@test.com'
process.env.ADMIN_PASSWORD_HASH = await bcrypt.hash('adminpass123', 4)
delete process.env.MP_ACCESS_TOKEN
delete process.env.MP_WEBHOOK_SECRET
delete process.env.CORS_ORIGIN
