"use client"

import { useState } from "react"
import Image from "next/image"
import type { MenuItem } from "@/data/menu"
import { useCart } from "@/context/CartContext"
import { ShoppingCart } from "lucide-react"
import TiltCard from "@/components/TiltCard"

const fallbacks: Record<string, string> = {
  pizza: "🍕",
  sides: "🍟",
  drinks: "🥤",
  deals: "🔥",
}

export default function MenuItemCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const [imgError, setImgError] = useState(false)

  const handleAdd = () => {
    addItem(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 hover:border-orange-200">
      <TiltCard maxTilt={6}>
        <div className="relative h-44 overflow-hidden bg-orange-100 sm:h-48">
          {item.image && !imgError ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-110"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-100 to-orange-200">
              <span className="text-5xl transition duration-500 group-hover:scale-125">
                {fallbacks[item.category] || "🍽️"}
              </span>
            </div>
          )}
          {item.popular && (
            <span className="absolute right-2 top-2 rounded-full bg-orange-600 px-2.5 py-0.5 text-xs font-medium text-white shadow">
              Popular
            </span>
          )}
        </div>
      </TiltCard>

      <div className="flex flex-1 flex-col p-4" style={{ transformStyle: "preserve-3d" }}>
        <h3 className="mb-1 text-lg font-semibold text-gray-900">{item.name}</h3>
        <p className="mb-3 text-sm text-gray-500">{item.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-orange-600">GH₵{item.price}</span>
          <button
            onClick={handleAdd}
            disabled={added}
            className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-white transition-all active:scale-90 ${
              added
                ? "bg-green-500 scale-105"
                : "bg-orange-600 hover:bg-orange-700 hover:scale-105"
            }`}
          >
            <ShoppingCart size={18} className={added ? "animate-bounce" : ""} />
            {added ? "Added!" : "Add"}
          </button>
        </div>
      </div>
    </div>
  )
}
