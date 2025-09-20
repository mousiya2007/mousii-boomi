"use client"

import { useState, useEffect } from "react"
import {
  type Expense,
  getStoredExpenses,
  saveExpense,
  updateExpense,
  deleteExpense,
  getTodaysTotal,
} from "@/lib/expenses"
import { useAuth } from "@/hooks/use-auth"

export function useExpenses() {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadExpenses()
    } else {
      setExpenses([])
      setLoading(false)
    }
  }, [user])

  const loadExpenses = () => {
    if (!user) return

    try {
      const userExpenses = getStoredExpenses(user.id)
      setExpenses(userExpenses)
    } catch (error) {
      console.error("Error loading expenses:", error)
    } finally {
      setLoading(false)
    }
  }

  const addExpense = async (expenseData: { title: string; amount: number; date: string; category?: string }) => {
    if (!user) throw new Error("User not authenticated")

    try {
      const newExpense = saveExpense(expenseData, user.id)
      setExpenses((prev) => [newExpense, ...prev])
      return newExpense
    } catch (error) {
      console.error("Error adding expense:", error)
      throw error
    }
  }

  const editExpense = async (expenseId: string, updates: Partial<Expense>) => {
    if (!user) throw new Error("User not authenticated")

    try {
      const updatedExpense = updateExpense(expenseId, updates, user.id)
      if (updatedExpense) {
        setExpenses((prev) => prev.map((expense) => (expense.id === expenseId ? updatedExpense : expense)))
        return updatedExpense
      }
      throw new Error("Failed to update expense")
    } catch (error) {
      console.error("Error updating expense:", error)
      throw error
    }
  }

  const removeExpense = async (expenseId: string) => {
    if (!user) throw new Error("User not authenticated")

    try {
      const success = deleteExpense(expenseId, user.id)
      if (success) {
        setExpenses((prev) => prev.filter((expense) => expense.id !== expenseId))
      } else {
        throw new Error("Failed to delete expense")
      }
    } catch (error) {
      console.error("Error deleting expense:", error)
      throw error
    }
  }

  const todaysTotal = user ? getTodaysTotal(user.id) : 0

  return {
    expenses,
    loading,
    addExpense,
    editExpense,
    removeExpense,
    todaysTotal,
    refreshExpenses: loadExpenses,
  }
}
