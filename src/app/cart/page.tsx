"use client"

import Link from "next/link"
import { useCart } from "@/context/CartContext"
import CartItemRow from "@/components/CartItemRow"
import { ShoppingBag, ArrowRight } from "lucide-react"
import Reveal from "@/components/Reveal"
import StaggerContainer from "@/components/StaggerContainer"

export default function CartPage() {
  const { items, totalItems, totalPrice, clearCart, hydrated } = useCart()

  if (hydrated && items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto mb-4 text-gray-300" />
        <h2 className="mb-2 text-2xl font-bold text-gray-900">Your cart is empty</h2>
        <p className="mb-6 text-gray-500">Add some delicious pizza to get started!</p>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition-all hover:bg-orange-700 hover:scale-105 active:scale-95"
        >
          Browse Menu
          <ArrowRight size={20} />
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Reveal direction="down">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            Cart ({totalItems} {totalItems === 1 ? "item" : "items"})
          </h1>
          <button
            onClick={clearCart}
            className="text-sm font-medium text-red-500 transition hover:underline hover:text-red-600"
          >
            Clear All
          </button>
        </div>
      </Reveal>

      <StaggerContainer
        className="mb-6 flex flex-col gap-3"
        staggerDelay={0.06}
        direction="up"
      >
        {items.map((cartItem) => (
          <CartItemRow key={cartItem.item.id} cartItem={cartItem} />
        ))}
      </StaggerContainer>

      <Reveal direction="up">
        <div className="rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-md">
          <div className="mb-2 flex justify-between text-lg">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold">GH₵{totalPrice}</span>
          </div>
          <div className="mb-4 flex justify-between text-sm text-gray-400">
            <span>Delivery fee calculated at checkout</span>
          </div>
          <Link
            href="/order"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition-all hover:bg-orange-700 hover:scale-[1.02] active:scale-95"
          >
            Proceed to Order
            <ArrowRight size={20} />
          </Link>
        </div>
      </Reveal>
    </div>
  )
}
