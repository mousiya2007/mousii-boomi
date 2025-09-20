"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useExpenses } from "@/hooks/use-expenses"
import { formatCurrency } from "@/lib/expenses"
import { DollarSign, TrendingUp, Calendar, Target } from "lucide-react"

export function ExpenseStats() {
  const { expenses, todaysTotal } = useExpenses()

  // Calculate statistics
  const thisMonth = new Date().toISOString().slice(0, 7) // YYYY-MM format
  const monthlyExpenses = expenses.filter((expense) => expense.date.startsWith(thisMonth))
  const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  const thisWeek = getThisWeekExpenses(expenses)
  const weeklyTotal = thisWeek.reduce((sum, expense) => sum + expense.amount, 0)

  const averageDaily = monthlyExpenses.length > 0 ? monthlyTotal / new Date().getDate() : 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Today's Total</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{formatCurrency(todaysTotal)}</div>
          <p className="text-xs text-muted-foreground">{todaysTotal > 0 ? "Spent today" : "No expenses today"}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">This Week</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(weeklyTotal)}</div>
          <p className="text-xs text-muted-foreground">
            {thisWeek.length} expense{thisWeek.length !== 1 ? "s" : ""} this week
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">This Month</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(monthlyTotal)}</div>
          <p className="text-xs text-muted-foreground">
            {monthlyExpenses.length} expense{monthlyExpenses.length !== 1 ? "s" : ""} this month
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Daily Average</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(averageDaily)}</div>
          <p className="text-xs text-muted-foreground">Based on this month</p>
        </CardContent>
      </Card>
    </div>
  )
}

function getThisWeekExpenses(expenses: any[]) {
  const now = new Date()
  const startOfWeek = new Date(now)
  startOfWeek.setDate(now.getDate() - now.getDay()) // Start of week (Sunday)
  startOfWeek.setHours(0, 0, 0, 0)

  const endOfWeek = new Date(startOfWeek)
  endOfWeek.setDate(startOfWeek.getDate() + 6) // End of week (Saturday)
  endOfWeek.setHours(23, 59, 59, 999)

  return expenses.filter((expense) => {
    const expenseDate = new Date(expense.date)
    return expenseDate >= startOfWeek && expenseDate <= endOfWeek
  })
}
