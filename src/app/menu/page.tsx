"use client"

import { useState } from "react"
import { categories, menuItems, type MenuItem } from "@/data/menu"
import MenuItemCard from "@/components/MenuItemCard"
import Reveal from "@/components/Reveal"
import StaggerContainer from "@/components/StaggerContainer"

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filtered: MenuItem[] =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Reveal direction="down">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">Our Menu</h1>
        <p className="mb-6 text-gray-500">Freshly baked, always delicious.</p>
      </Reveal>

      <Reveal direction="up">
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-orange-600 text-white shadow-md scale-105"
                  : "bg-white text-gray-600 hover:bg-orange-100 hover:scale-105"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </Reveal>

      <StaggerContainer
        className="grid gap-4 sm:grid-cols-2"
        staggerDelay={0.06}
        direction="alternate"
        threshold={0.05}
      >
        {filtered.map((item) => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </StaggerContainer>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-gray-400">
          No items in this category yet.
        </p>
      )}
    </div>
  )
}
