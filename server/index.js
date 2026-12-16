import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import path from 'node:path'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import contactRoutes from './routes/contact.js'

const app = express()
const PORT = process.env.PORT || 5000

app.set('trust proxy', 1) // correct visitor IPs behind Render and similar hosts
if (process.env.CLIENT_URL) app.use(cors({ origin: process.env.CLIENT_URL }))
app.use(express.json({ limit: '20kb' }))

app.get('/api/health', (req, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 }))
app.use('/api/contact', contactRoutes)

// In production the same server also serves the built React app.
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../client/dist')
if (existsSync(dist)) app.use(express.static(dist))

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB connection failed:', err.message))
} else {
  console.warn('MONGODB_URI is not set, so the contact form will not save messages.')
}
