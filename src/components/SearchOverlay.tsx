import { useState, useEffect, useRef } from "react"
import { X, Search } from "lucide-react"
import { menuItems } from "@/data/menu"
import { useCart } from "@/context/CartContext"
import type { MenuItem } from "@/data/menu"

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const { addItem } = useCart()
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set())

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const results = query.trim()
    ? menuItems.filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : []

  const handleAdd = (item: MenuItem) => {
    addItem(item)
    setAddedIds((prev) => new Set(prev).add(item.id))
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev)
        next.delete(item.id)
        return next
      })
    }, 1200)
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white animate-fade-in">
      <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3">
        <Search size={20} className="text-gray-400" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search pizza, sides, deals..."
          className="flex-1 text-lg outline-none placeholder:text-gray-300"
        />
        {query && (
          <button onClick={() => setQuery("")} className="text-sm text-gray-400 hover:text-gray-600">
            Clear
          </button>
        )}
        <button onClick={onClose} className="rounded-full p-1.5 hover:bg-gray-100 transition">
          <X size={22} className="text-gray-500" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {query && results.length === 0 && (
          <p className="mt-10 text-center text-gray-400">No items found for &ldquo;{query}&rdquo;</p>
        )}
        <div className="flex flex-col gap-3">
          {results.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 rounded-xl border border-gray-100 bg-gray-50 p-3 transition hover:border-orange-200"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 text-xl">
                🍕
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate font-semibold text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-500">GH₵{item.price}</p>
              </div>
              <button
                onClick={() => handleAdd(item)}
                className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition active:scale-90 ${
                  addedIds.has(item.id)
                    ? "bg-green-500 text-white"
                    : "bg-orange-600 text-white hover:bg-orange-700"
                }`}
              >
                {addedIds.has(item.id) ? "Added!" : "Add"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
