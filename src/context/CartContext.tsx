"use client"

import { createContext, useContext, useReducer, useEffect, useState, type ReactNode } from "react"
import type { MenuItem } from "@/data/menu"

export interface CartItem {
  item: MenuItem
  quantity: number
}

type CartAction =
  | { type: "ADD_ITEM"; payload: MenuItem }
  | { type: "REMOVE_ITEM"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "REPLACE_CART"; payload: CartItem[] }

interface CartState {
  items: CartItem[]
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const existing = state.items.find((i) => i.item.id === action.payload.id)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.item.id === action.payload.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        }
      }
      return { items: [...state.items, { item: action.payload, quantity: 1 }] }
    }
    case "REMOVE_ITEM":
      return { items: state.items.filter((i) => i.item.id !== action.payload) }
    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        return { items: state.items.filter((i) => i.item.id !== action.payload.id) }
      }
      return {
        items: state.items.map((i) =>
          i.item.id === action.payload.id
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      }
    }
    case "CLEAR_CART":
      return { items: [] }
    case "REPLACE_CART":
      return { items: action.payload }
    default:
      return state
  }
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: MenuItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
  hydrated: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("peespizza-cart")
    if (saved) {
      try {
        const parsed: CartItem[] = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          dispatch({ type: "REPLACE_CART", payload: parsed })
        }
      } catch { /* ignore */ }
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    localStorage.setItem("peespizza-cart", JSON.stringify(state.items))
  }, [state.items])

  const addItem = (item: MenuItem) => dispatch({ type: "ADD_ITEM", payload: item })
  const removeItem = (id: string) => dispatch({ type: "REMOVE_ITEM", payload: id })
  const updateQuantity = (id: string, quantity: number) =>
    dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  const clearCart = () => dispatch({ type: "CLEAR_CART" })

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = state.items.reduce((sum, i) => sum + i.item.price * i.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items: state.items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice, hydrated }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}
