export interface Expense {
  id: string
  userId: string
  title: string
  amount: number
  date: string // ISO date string
  category?: string
  createdAt: string
}

export const EXPENSES_STORAGE_KEY = "expense_tracker_expenses"

export function getStoredExpenses(userId: string): Expense[] {
  if (typeof window === "undefined") return []

  try {
    const stored = localStorage.getItem(EXPENSES_STORAGE_KEY)
    if (stored) {
      const allExpenses: Expense[] = JSON.parse(stored)
      return allExpenses.filter((expense) => expense.userId === userId)
    }
  } catch (error) {
    console.error("Error parsing stored expenses:", error)
  }

  return []
}

export function saveExpense(expense: Omit<Expense, "id" | "createdAt">, userId: string): Expense {
  if (typeof window === "undefined") throw new Error("Cannot save expense on server")

  const newExpense: Expense = {
    ...expense,
    id: Date.now().toString(),
    userId,
    createdAt: new Date().toISOString(),
  }

  try {
    const stored = localStorage.getItem(EXPENSES_STORAGE_KEY)
    const allExpenses: Expense[] = stored ? JSON.parse(stored) : []
    allExpenses.push(newExpense)
    localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(allExpenses))
    return newExpense
  } catch (error) {
    console.error("Error saving expense:", error)
    throw new Error("Failed to save expense")
  }
}

export function updateExpense(expenseId: string, updates: Partial<Expense>, userId: string): Expense | null {
  if (typeof window === "undefined") return null

  try {
    const stored = localStorage.getItem(EXPENSES_STORAGE_KEY)
    if (!stored) return null

    const allExpenses: Expense[] = JSON.parse(stored)
    const expenseIndex = allExpenses.findIndex((e) => e.id === expenseId && e.userId === userId)

    if (expenseIndex === -1) return null

    allExpenses[expenseIndex] = { ...allExpenses[expenseIndex], ...updates }
    localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(allExpenses))

    return allExpenses[expenseIndex]
  } catch (error) {
    console.error("Error updating expense:", error)
    return null
  }
}

export function deleteExpense(expenseId: string, userId: string): boolean {
  if (typeof window === "undefined") return false

  try {
    const stored = localStorage.getItem(EXPENSES_STORAGE_KEY)
    if (!stored) return false

    const allExpenses: Expense[] = JSON.parse(stored)
    const filteredExpenses = allExpenses.filter((e) => !(e.id === expenseId && e.userId === userId))

    localStorage.setItem(EXPENSES_STORAGE_KEY, JSON.stringify(filteredExpenses))
    return true
  } catch (error) {
    console.error("Error deleting expense:", error)
    return false
  }
}

export function getTodaysTotal(userId: string): number {
  const today = new Date().toISOString().split("T")[0]
  const expenses = getStoredExpenses(userId)

  return expenses.filter((expense) => expense.date === today).reduce((total, expense) => total + expense.amount, 0)
}

export function getExpensesByDateRange(userId: string, startDate: string, endDate: string): Expense[] {
  const expenses = getStoredExpenses(userId)

  return expenses.filter((expense) => {
    return expense.date >= startDate && expense.date <= endDate
  })
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}
