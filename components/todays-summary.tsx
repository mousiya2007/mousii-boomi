"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useExpenses } from "@/hooks/use-expenses"
import { formatCurrency, formatDate } from "@/lib/expenses"
import { Calendar, TrendingUp, TrendingDown, Minus } from "lucide-react"

export function TodaysSummary() {
  const { expenses, todaysTotal } = useExpenses()

  // Get today's expenses
  const today = new Date().toISOString().split("T")[0]
  const todaysExpenses = expenses.filter((expense) => expense.date === today)

  // Get yesterday's total for comparison
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().split("T")[0]
  const yesterdaysExpenses = expenses.filter((expense) => expense.date === yesterdayStr)
  const yesterdaysTotal = yesterdaysExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  // Calculate difference
  const difference = todaysTotal - yesterdaysTotal
  const percentageChange = yesterdaysTotal > 0 ? (difference / yesterdaysTotal) * 100 : 0

  // Get trend icon and color
  const getTrendInfo = () => {
    if (difference > 0) {
      return {
        icon: TrendingUp,
        color: "text-red-500",
        bgColor: "bg-red-50",
        text: `+${formatCurrency(difference)} vs yesterday`,
        badge: "Higher",
      }
    } else if (difference < 0) {
      return {
        icon: TrendingDown,
        color: "text-green-500",
        bgColor: "bg-green-50",
        text: `${formatCurrency(difference)} vs yesterday`,
        badge: "Lower",
      }
    } else {
      return {
        icon: Minus,
        color: "text-muted-foreground",
        bgColor: "bg-muted",
        text: "Same as yesterday",
        badge: "Same",
      }
    }
  }

  const trendInfo = getTrendInfo()
  const TrendIcon = trendInfo.icon

  return (
    <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Today's Summary
          <Badge variant="outline" className="ml-auto">
            {formatDate(today)}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Today's Total */}
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">{formatCurrency(todaysTotal)}</div>
          <p className="text-muted-foreground">
            {todaysExpenses.length} expense{todaysExpenses.length !== 1 ? "s" : ""} today
          </p>
        </div>

        {/* Comparison with Yesterday */}
        {yesterdaysTotal > 0 && (
          <div className={`flex items-center justify-center gap-2 p-3 rounded-lg ${trendInfo.bgColor}`}>
            <TrendIcon className={`w-4 h-4 ${trendInfo.color}`} />
            <span className={`text-sm font-medium ${trendInfo.color}`}>{trendInfo.text}</span>
            {Math.abs(percentageChange) > 0 && (
              <Badge variant="secondary" className="text-xs">
                {Math.abs(percentageChange).toFixed(1)}%
              </Badge>
            )}
          </div>
        )}

        {/* Today's Expenses Breakdown */}
        {todaysExpenses.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-muted-foreground">Today's Expenses:</h4>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {todaysExpenses.slice(0, 5).map((expense) => (
                <div key={expense.id} className="flex items-center justify-between text-sm">
                  <span className="truncate flex-1">{expense.title}</span>
                  <span className="font-medium ml-2">{formatCurrency(expense.amount)}</span>
                </div>
              ))}
              {todaysExpenses.length > 5 && (
                <p className="text-xs text-muted-foreground text-center">
                  +{todaysExpenses.length - 5} more expense{todaysExpenses.length - 5 !== 1 ? "s" : ""}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Empty State */}
        {todaysExpenses.length === 0 && (
          <div className="text-center py-4">
            <p className="text-muted-foreground text-sm">No expenses recorded for today yet.</p>
            <p className="text-muted-foreground text-xs mt-1">Add your first expense to start tracking!</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
