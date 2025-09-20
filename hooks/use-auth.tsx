"use client"

import { useState, useEffect, createContext, useContext, type ReactNode } from "react"
import { type User, type AuthState, getStoredAuth, setStoredAuth, signUp, signIn } from "@/lib/auth"

interface AuthContextType extends AuthState {
  signUp: (email: string, password: string, name: string) => Promise<{ user?: User; error?: string }>
  signIn: (email: string, password: string) => Promise<{ user?: User; error?: string }>
  signOut: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({ user: null, isAuthenticated: false })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load auth state from localStorage on mount
    const stored = getStoredAuth()
    setAuthState(stored)
    setLoading(false)
  }, [])

  const handleSignUp = async (email: string, password: string, name: string) => {
    const result = await signUp(email, password, name)
    if (result.user) {
      const newAuthState = { user: result.user, isAuthenticated: true }
      setAuthState(newAuthState)
      setStoredAuth(result.user)
    }
    return result
  }

  const handleSignIn = async (email: string, password: string) => {
    const result = await signIn(email, password)
    if (result.user) {
      const newAuthState = { user: result.user, isAuthenticated: true }
      setAuthState(newAuthState)
      setStoredAuth(result.user)
    }
    return result
  }

  const handleSignOut = () => {
    setAuthState({ user: null, isAuthenticated: false })
    setStoredAuth(null)
  }

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        signUp: handleSignUp,
        signIn: handleSignIn,
        signOut: handleSignOut,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
