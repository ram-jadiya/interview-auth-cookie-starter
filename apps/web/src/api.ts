export interface AuthUser {
  id: string
  email: string
  name: string
}

interface LoginInput {
  email: string
  password: string
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4100'

export async function login(input: LoginInput): Promise<AuthUser> {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(input)

    // TODO(candidate): include cookies in cross-origin browser requests.
  })

  const data = await parseJson(response)

  if (!response.ok) {
    throw new Error(data.message ?? 'Login failed')
  }

  return data.user as AuthUser
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    method: 'GET'

    // TODO(candidate): include cookies in this request.
  })

  if (response.status === 401) {
    return null
  }

  const data = await parseJson(response)

  if (!response.ok) {
    throw new Error(data.message ?? 'Failed to load current user')
  }

  return data.user as AuthUser
}

export async function logout(): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/auth/logout`, {
    method: 'POST'

    // TODO(candidate): include cookies so the API can clear the session.
  })

  const data = await parseJson(response)

  if (!response.ok) {
    throw new Error(data.message ?? 'Logout failed')
  }
}

async function parseJson(response: Response): Promise<Record<string, any>> {
  try {
    return await response.json()
  } catch {
    return {}
  }
}
