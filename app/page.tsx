"use client"

import { useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { AuthForm } from "@/components/auth-form"
import { ExpenseTracker } from "@/components/expense-tracker"

export default function HomePage() {
  const { isAuthenticated, loading } = useAuth()
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signin")

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Daily Expense Tracker</h1>
            <p className="text-muted-foreground">Take control of your finances</p>
          </div>
          <AuthForm mode={authMode} onToggleMode={() => setAuthMode(authMode === "signin" ? "signup" : "signin")} />
        </div>
      </div>
    )
  }

  return <ExpenseTracker />
}
