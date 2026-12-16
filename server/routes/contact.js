import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import mongoose from 'mongoose'
import Message from '../models/Message.js'

const router = Router()

// Limits spam: 5 messages per visitor every 15 minutes.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: { error: 'Too many messages. Please try again later.' },
})

router.post('/', limiter, async (req, res) => {
  const { name, email, subject = '', message } = req.body ?? {}
  if ([name, email, subject, message].some((v) => typeof v !== 'string')) {
    return res.status(400).json({ error: 'Please fill in your name, email and message.' })
  }
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: 'The message service is unavailable. Please email me directly.' })
  }
  try {
    await Message.create({ name, email, subject, message })
    res.status(201).json({ ok: true })
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Please check your name, email and message.' })
    }
    console.error(err)
    res.status(500).json({ error: 'Something went wrong. Please email me directly.' })
  }
})

export default router
