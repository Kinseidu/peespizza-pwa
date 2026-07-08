"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Phone, MapPin, Clock, ExternalLink, Send } from "lucide-react"
import { usePlatform } from "@/lib/usePlatform"

export default function Footer() {
  const { isNative } = usePlatform()
  const pathname = usePathname()
  const [email, setEmail] = useState("")

  if (pathname.startsWith("/admin")) return null
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className={`${isNative ? "hidden" : ""} bg-gray-900 text-gray-300`}>
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-3 font-bold text-white">Contact Us</h3>
            <div className="flex items-start gap-2 text-sm">
              <MapPin size={16} className="mt-0.5 shrink-0 text-orange-400" />
              <div>
                <p>Teberebie, UMaT Campus</p>
                <p className="mt-1">Brahabebom, Opp. Morning Star Lodge</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <Phone size={16} className="shrink-0 text-orange-400" />
              <span>053 263 6201</span>
            </div>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <Clock size={16} className="shrink-0 text-orange-400" />
              <span>Mon — Sun: 10:00 AM — 11:00 PM</span>
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-bold text-white">Quick Links</h3>
            <nav className="flex flex-col gap-2 text-sm">
              <Link href="/" className="hover:text-orange-400 transition">
                Home
              </Link>
              <Link href="/menu" className="hover:text-orange-400 transition">
                Our Menu
              </Link>
              <Link href="/cart" className="hover:text-orange-400 transition">
                Cart
              </Link>
              <Link href="/order" className="hover:text-orange-400 transition">
                Order Online
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="mb-3 font-bold text-white">Follow Us</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href="https://www.instagram.com/peespizza/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-orange-400 transition"
              >
                <ExternalLink size={14} />
                Instagram
              </a>
              <a
                href="https://x.com/PeesPizza"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-orange-400 transition"
              >
                <ExternalLink size={14} />
                X (Twitter)
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=233532636201"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-orange-400 transition"
              >
                <ExternalLink size={14} />
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-bold text-white">Newsletter</h3>
            <p className="mb-3 text-sm text-gray-400">
              Subscribe for special offers and updates.
            </p>
            {subscribed ? (
              <p className="text-sm text-green-400">
                Thanks for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="min-w-0 flex-1 rounded-lg bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none ring-1 ring-gray-700 focus:ring-orange-500"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="rounded-lg bg-orange-600 px-3 py-2 text-white transition hover:bg-orange-700"
                >
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Pees Pizza. All rights reserved.
          <span className="mx-2">|</span>
          <Link href="/admin" className="hover:text-orange-400 transition">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
