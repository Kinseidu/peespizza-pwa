"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCart } from "@/context/CartContext"
import { ShoppingCart, Pizza, Home, MessageCircle, Search } from "lucide-react"
import SearchOverlay from "./SearchOverlay"
import { usePlatform } from "@/lib/usePlatform"

export default function Header() {
  const { totalItems } = useCart()
  const pathname = usePathname()
  const { isNative } = usePlatform()
  const [searchOpen, setSearchOpen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setHydrated(true)
  }, [])

  if (pathname.startsWith("/admin")) return null

  const badge = hydrated ? totalItems : 0

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/menu", label: "Menu", icon: Pizza },
    { href: "/cart", label: "Cart", icon: ShoppingCart, badge },
    { href: "/order", label: "Order", icon: MessageCircle },
  ]

  const bottomNavLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/menu", label: "Menu", icon: Pizza },
    { id: "search", label: "Search", icon: Search },
    { href: "/cart", label: "Cart", icon: ShoppingCart, badge },
    { href: "/order", label: "Order", icon: MessageCircle },
  ]

  return (
    <>
      <header className="sticky top-0 z-50 bg-orange-600 text-white shadow-md animate-fade-in-down">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight transition hover:opacity-80">
            <Pizza size={26} />
            <span>Pees Pizza</span>
          </Link>

          <nav className="hidden items-center gap-6 sm:flex">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-sm font-medium transition hover:text-orange-200"
            >
              <Search size={20} />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition hover:text-orange-200 ${
                  pathname === link.href ? "text-orange-200" : ""
                }`}
              >
                {link.href === "/cart" ? (
                  <>
                    <ShoppingCart size={22} />
                    {(link.badge ?? 0) > 0 && (
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-orange-600">
                        {link.badge}
                      </span>
                    )}
                  </>
                ) : (
                  link.label
                )}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {isNative && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-orange-200 bg-white px-2 pb-2 pt-1 shadow-lg">
        {bottomNavLinks.map((link) =>
          link.id === "search" ? (
            <button
              key="search"
              onClick={() => setSearchOpen(true)}
              className="flex flex-col items-center gap-0.5 px-3 py-1 text-xs font-medium text-gray-500 transition hover:text-orange-500 active:scale-90"
            >
              <Search size={22} />
              <span>Search</span>
            </button>
          ) : (
            <Link
              key={link.href}
              href={link.href!}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1 text-xs font-medium transition active:scale-90 ${
                pathname === link.href
                  ? "text-orange-600"
                  : "text-gray-500 hover:text-orange-500"
              }`}
            >
              <link.icon size={22} />
              <span>{link.label}</span>
              {(link.badge ?? 0) > 0 && link.href === "/cart" && (
                <span className="absolute -right-1 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[10px] font-bold text-white">
                  {link.badge}
                </span>
              )}
            </Link>
          )
        )}
      </nav>
      )}

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  )
}
