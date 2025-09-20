"use client"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { AddExpenseForm } from "@/components/add-expense-form"
import { ExpenseList } from "@/components/expense-list"
import { ExpenseStats } from "@/components/expense-stats"
import { TodaysSummary } from "@/components/todays-summary"
import { LogOut, User } from "lucide-react"

export function ExpenseTracker() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen">
      <header className="glass-strong sticky top-0 z-10 border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-lg">Daily Expense Tracker</h1>
              <p className="text-sm text-white/80 drop-shadow">Welcome back, {user?.name}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-white/80 drop-shadow">
                <User className="w-4 h-4" />
                {user?.email}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={signOut}
                className="flex items-center gap-2 glass-tab text-white border-white/30 hover:bg-white/20 bg-transparent"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <section>
            <TodaysSummary />
          </section>

          {/* Statistics Cards */}
          <section>
            <ExpenseStats />
          </section>

          {/* Add Expense Form */}
          <section>
            <AddExpenseForm />
          </section>

          {/* Expenses List */}
          <section>
            <ExpenseList />
          </section>
        </div>
      </main>

      <footer className="glass border-t border-white/20 mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-white/80 drop-shadow">
            <p>Daily Expense Tracker - Take control of your finances</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
