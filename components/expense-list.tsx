"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useExpenses } from "@/hooks/use-expenses"
import { formatCurrency, formatDate } from "@/lib/expenses"
import { Trash2, Calendar, Tag, Filter } from "lucide-react"

type FilterType = "all" | "today" | "week" | "month"

export function ExpenseList() {
  const { expenses, loading, removeExpense } = useExpenses()
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")

  const handleDelete = async (expenseId: string) => {
    setError("")
    setDeletingId(expenseId)

    try {
      await removeExpense(expenseId)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete expense")
    } finally {
      setDeletingId(null)
    }
  }

  const getFilteredExpenses = () => {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    switch (activeFilter) {
      case "today":
        return expenses.filter((expense) => new Date(expense.date) >= today)
      case "week":
        return expenses.filter((expense) => new Date(expense.date) >= weekAgo)
      case "month":
        return expenses.filter((expense) => new Date(expense.date) >= monthAgo)
      default:
        return expenses
    }
  }

  const filteredExpenses = getFilteredExpenses()

  if (loading) {
    return (
      <Card className="glass">
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
            <span className="ml-2 text-muted-foreground">Loading expenses...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive" className="glass-strong">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="glass rounded-xl p-1">
        <div className="flex gap-1">
          {[
            { key: "all", label: "All Expenses", icon: Filter },
            { key: "today", label: "Today", icon: Calendar },
            { key: "week", label: "This Week", icon: Calendar },
            { key: "month", label: "This Month", icon: Calendar },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key as FilterType)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeFilter === key
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
              <span className="sm:hidden">{key === "all" ? "All" : key.charAt(0).toUpperCase() + key.slice(1)}</span>
            </button>
          ))}
        </div>
      </div>

      {filteredExpenses.length === 0 ? (
        <Card className="glass-strong">
          <CardContent className="p-6 text-center">
            <div className="text-muted-foreground">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">
                {activeFilter === "all" ? "No expenses yet" : `No expenses for ${activeFilter}`}
              </p>
              <p className="text-sm">
                {activeFilter === "all"
                  ? "Add your first expense to get started tracking your spending."
                  : `Try selecting a different time period or add some expenses.`}
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="glass-strong">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              {activeFilter === "all"
                ? "All Expenses"
                : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Expenses`}
              <Badge variant="secondary" className="ml-auto">
                {filteredExpenses.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {filteredExpenses.map((expense) => (
                <div key={expense.id} className="p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-medium text-foreground truncate">{expense.title}</h3>
                        {expense.category && (
                          <Badge variant="secondary" className="text-xs glass">
                            <Tag className="w-3 h-3 mr-1" />
                            {expense.category}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{formatDate(expense.date)}</p>
                    </div>

                    <div className="flex items-center gap-2 ml-4">
                      <span className="font-semibold text-lg text-foreground">{formatCurrency(expense.amount)}</span>

                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(expense.id)}
                          disabled={deletingId === expense.id}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10 glass"
                        >
                          {deletingId === expense.id ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
