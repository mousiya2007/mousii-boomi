export interface User {
  id: string
  email: string
  name: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

export const AUTH_STORAGE_KEY = "expense_tracker_auth"

export function getStoredAuth(): AuthState {
  if (typeof window === "undefined") {
    return { user: null, isAuthenticated: false }
  }

  try {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return {
        user: parsed.user,
        isAuthenticated: !!parsed.user,
      }
    }
  } catch (error) {
    console.error("Error parsing stored auth:", error)
  }

  return { user: null, isAuthenticated: false }
}

export function setStoredAuth(user: User | null): void {
  if (typeof window === "undefined") return

  if (user) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user }))
  } else {
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePassword(password: string): boolean {
  return password.length >= 6
}

// Mock authentication functions
export async function signUp(email: string, password: string, name: string): Promise<{ user?: User; error?: string }> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (!validateEmail(email)) {
    return { error: "Please enter a valid email address" }
  }

  if (!validatePassword(password)) {
    return { error: "Password must be at least 6 characters long" }
  }

  if (!name.trim()) {
    return { error: "Please enter your name" }
  }

  // Check if user already exists
  const existingUsers = getStoredUsers()
  if (existingUsers.some((u) => u.email === email)) {
    return { error: "An account with this email already exists" }
  }

  const user: User = {
    id: Date.now().toString(),
    email,
    name: name.trim(),
  }

  // Store user in users list
  const users = [...existingUsers, user]
  localStorage.setItem("expense_tracker_users", JSON.stringify(users))

  return { user }
}

export async function signIn(email: string, password: string): Promise<{ user?: User; error?: string }> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  if (!validateEmail(email)) {
    return { error: "Please enter a valid email address" }
  }

  if (!password) {
    return { error: "Please enter your password" }
  }

  // Find user in stored users
  const users = getStoredUsers()
  const user = users.find((u) => u.email === email)

  if (!user) {
    return { error: "No account found with this email address" }
  }

  return { user }
}

function getStoredUsers(): User[] {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem("expense_tracker_users")
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}
