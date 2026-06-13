import { FormEvent, useEffect, useState } from 'react'

import { AuthUser, getCurrentUser, login, logout } from './api'

export function App() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [email, setEmail] = useState('alex@example.test')
  const [password, setPassword] = useState('password123')
  const [isCheckingSession, setIsCheckingSession] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(err => setError(err instanceof Error ? err.message : 'Session check failed'))
      .finally(() => setIsCheckingSession(false))
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      const nextUser = await login({ email, password })
      setUser(nextUser)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleLogout() {
    setError(null)
    setIsSubmitting(true)

    try {
      await logout()
      setUser(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Logout failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isCheckingSession) {
    return (
      <main className='shell'>
        <section className='panel'>
          <p className='eyebrow'>Checking session</p>
          <h1>Loading...</h1>
        </section>
      </main>
    )
  }

  return (
    <main className='shell'>
      {user ? (
        <section className='panel'>
          <p className='eyebrow'>Protected dashboard</p>
          <h1>Welcome, {user.name}</h1>
          <p className='muted'>You are authenticated with a server-set HttpOnly cookie.</p>
          <dl className='details'>
            <div>
              <dt>User ID</dt>
              <dd>{user.id}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
          </dl>
          <button type='button' onClick={handleLogout} disabled={isSubmitting}>
            {isSubmitting ? 'Signing out...' : 'Sign out'}
          </button>
          {error ? <p className='error'>{error}</p> : null}
        </section>
      ) : (
        <section className='panel'>
          <p className='eyebrow'>Auth cookie exercise</p>
          <h1>Sign in</h1>
          <p className='muted'>Use the demo account from the README.</p>
          <form onSubmit={handleSubmit}>
            <label>
              Email
              <input value={email} onChange={event => setEmail(event.target.value)} autoComplete='email' />
            </label>
            <label>
              Password
              <input
                value={password}
                onChange={event => setPassword(event.target.value)}
                type='password'
                autoComplete='current-password'
              />
            </label>
            <button type='submit' disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          {error ? <p className='error'>{error}</p> : null}
        </section>
      )}
    </main>
  )
}
