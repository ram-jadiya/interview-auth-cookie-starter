import 'dotenv/config'

import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import jwt from 'jsonwebtoken'

interface DemoUser {
  id: string
  email: string
  name: string
  password: string
}

interface SessionPayload {
  sub: string
  email: string
  name: string
}

const app = express()
const port = Number(process.env.PORT ?? 4100)
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173'
const cookieName = process.env.COOKIE_NAME ?? 'access_token'
const jwtSecret = process.env.JWT_SECRET ?? 'dev-only-secret-change-me'
const isProduction = process.env.NODE_ENV === 'production'

const demoUsers: DemoUser[] = [
  {
    id: 'user_001',
    email: 'alex@example.test',
    name: 'Alex Morgan',
    password: 'password123'
  }
]

app.use(express.json())
app.use(cookieParser())

app.use(
  cors({
    origin: clientOrigin

    // TODO(candidate): allow browser requests to include cookies.
  })
)

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string }
  const user = demoUsers.find(candidate => candidate.email === email && candidate.password === password)

  if (!user) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  const payload: SessionPayload = {
    sub: user.id,
    email: user.email,
    name: user.name
  }

  const token = jwt.sign(payload, jwtSecret, { expiresIn: '30m' })

  // TODO(candidate): set an HttpOnly cookie named by `cookieName`.
  // The frontend should never receive the token in the JSON body.
  // Suggested options: httpOnly, sameSite='lax', secure in production, maxAge.

  return res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name
    }
  })
})

app.get('/auth/me', (req, res) => {
  // TODO(candidate): read the token from the cookie, verify it, and return the public user.
  // Return 401 when the cookie is missing or invalid.

  return res.status(401).json({ message: 'Not authenticated' })
})

app.post('/auth/logout', (_req, res) => {
  // TODO(candidate): clear the auth cookie using the same cookie settings.

  return res.json({ ok: true })
})

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
