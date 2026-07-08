"use client"

import type { CartItem } from "@/context/CartContext"
import { useCart } from "@/context/CartContext"
import { Minus, Plus, Trash2 } from "lucide-react"

export default function CartItemRow({ cartItem }: { cartItem: CartItem }) {
  const { addItem, removeItem, deleteItem } = useCart()

  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition-all hover:shadow-md hover:border-orange-200">
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900">{cartItem.item.name}</h3>
        <p className="text-sm text-gray-500">GH₵{cartItem.item.price} each</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 rounded-lg border">
          <button
            onClick={() => removeItem(cartItem.item)}
            className="p-2 text-gray-500 transition hover:text-orange-600 active:scale-90"
            aria-label="Decrease quantity"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center text-sm font-medium">
            {cartItem.quantity}
          </span>
          <button
            onClick={() => addItem(cartItem.item)}
            className="p-2 text-gray-500 transition hover:text-orange-600 active:scale-90"
            aria-label="Increase quantity"
          >
            <Plus size={16} />
          </button>
        </div>
        <span className="w-16 text-right font-semibold text-orange-600">
          GH₵{cartItem.item.price * cartItem.quantity}
        </span>
        <button
          onClick={() => deleteItem(cartItem.item)}
          className="p-1.5 text-gray-400 transition hover:text-red-500 active:scale-90"
          aria-label="Remove item"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  )
}
