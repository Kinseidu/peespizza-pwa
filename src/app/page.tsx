"use client"

import Link from "next/link"
import { ArrowRight, Phone, MapPin, Clock, Star, MessageCircle } from "lucide-react"
import { menuItems } from "@/data/menu"
import MenuItemCard from "@/components/MenuItemCard"
import Reveal from "@/components/Reveal"
import StaggerContainer from "@/components/StaggerContainer"
import { usePlatform } from "@/lib/usePlatform"

const testimonials = [
  {
    quote: "The best pizza in Tarkwa! Their pepperoni pizza is always fresh and loaded with toppings.",
    author: "Kwame A.",
    source: "Google Reviews",
  },
  {
    quote: "I love the Student Meal deal — perfect portion for my budget and so delicious!",
    author: "Mabel S.",
    source: "UMaT Student",
  },
  {
    quote: "The Chicken Tikka pizza is a game changer. Never had anything like it in the Western Region.",
    author: "James O.",
    source: "Facebook",
  },
]

const categories = [
  { key: "pizza" as const, label: "Pizzas", desc: "Hand-tossed, fire-kissed, loaded with the finest toppings" },
  { key: "sides" as const, label: "Sides & Drinks", desc: "The perfect companion to your pizza" },
  { key: "deals" as const, label: "Deals", desc: "Best value combos for you and your crew" },
]

export default function Home() {
  const { isNative } = usePlatform()

  if (isNative) {
    return <MobileHome />
  }

  return <WebHome />
}

function MobileHome() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
        {categories.map((cat) => {
          const items = menuItems.filter((i) => i.category === cat.key)
          return (
            <Reveal key={cat.key} direction="up">
              <div className="mb-10">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <div className="mb-1 h-1 w-12 rounded-full bg-orange-600" />
                    <h2 className="text-2xl font-bold text-gray-900">{cat.label}</h2>
                    <p className="text-sm text-gray-500">{cat.desc}</p>
                  </div>
                  <Link
                    href="/menu"
                    className="hidden items-center gap-1 text-sm font-medium text-orange-600 hover:underline sm:flex"
                  >
                    View All <ArrowRight size={14} />
                  </Link>
                </div>
                <StaggerContainer
                  className="grid gap-4 sm:grid-cols-3"
                  staggerDelay={0.06}
                  direction="alternate"
                >
                  {items.map((item) => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </StaggerContainer>
              </div>
            </Reveal>
          )
        })}
      </div>
    </div>
  )
}

function WebHome() {
  const pizzas = menuItems.filter((i) => i.category === "pizza")
  const sides = menuItems.filter((i) => i.category === "sides")
  const deals = menuItems.filter((i) => i.category === "deals")

  const featuredPizza = pizzas.find((i) => i.popular) || pizzas[0]
  const otherPizzas = pizzas.filter((i) => i.id !== featuredPizza.id).slice(0, 2)
  const featuredDeal = deals.find((i) => i.popular) || deals[0]
  const otherDeals = deals.filter((i) => i.id !== featuredDeal.id).slice(0, 2)

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-600 via-orange-700 to-red-800 px-4 py-20 text-white sm:py-28">
        <div className="absolute inset-0 opacity-10 animate-pulse-soft">
          <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white animate-float" />
          <div className="absolute -bottom-16 -right-16 h-80 w-80 rounded-full bg-white animate-float-slow" />
          <div className="absolute left-1/3 top-1/4 h-32 w-32 rounded-full bg-orange-300 animate-float" style={{ animationDelay: "1.5s" }} />
        </div>
        <div className="relative mx-auto max-w-4xl text-center">
          <Reveal direction="down" delay={0.1}>
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <span className="text-4xl">🍕</span>
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <h1 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Ghana&apos;s Tastiest Slice
            </h1>
          </Reveal>
          <Reveal direction="up" delay={0.35}>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-orange-100">
              Freshly baked pizza made with love. Hand-tossed, fire-kissed, and served with a
              smile at our two locations in Teberebie and Brahabebom.
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.5}>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 font-semibold text-orange-700 shadow-lg transition-all hover:bg-orange-50 hover:shadow-xl hover:scale-105 active:scale-95"
              >
                <ArrowRight size={20} />
                Order Now
              </Link>
              <a
                href="tel:+233532636201"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/70 px-8 py-3.5 font-semibold text-white transition-all hover:border-white hover:bg-white/10 hover:scale-105 active:scale-95"
              >
                <Phone size={18} />
                Call to Order
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal direction="up">
        <section className="mx-auto max-w-4xl px-4 -mt-8 relative z-10">
          <StaggerContainer
            className="grid gap-4 sm:grid-cols-3"
            staggerDelay={0.12}
            direction="up"
          >
            <div className="rounded-xl bg-white p-5 text-center shadow-md transition-all hover:shadow-lg hover:-translate-y-1">
              <MapPin className="mx-auto mb-2 text-orange-600" size={24} />
              <h3 className="font-semibold text-gray-900">Two Locations</h3>
              <p className="text-sm text-gray-500">UMaT Campus &amp; Brahabebom</p>
            </div>
            <div className="rounded-xl bg-white p-5 text-center shadow-md transition-all hover:shadow-lg hover:-translate-y-1">
              <Clock className="mx-auto mb-2 text-orange-600" size={24} />
              <h3 className="font-semibold text-gray-900">Open Daily</h3>
              <p className="text-sm text-gray-500">10:00 AM — 11:00 PM</p>
            </div>
            <div className="rounded-xl bg-white p-5 text-center shadow-md transition-all hover:shadow-lg hover:-translate-y-1">
              <Phone className="mx-auto mb-2 text-orange-600" size={24} />
              <h3 className="font-semibold text-gray-900">Call &amp; Collect</h3>
              <p className="text-sm text-gray-500">054 764 1771</p>
            </div>
          </StaggerContainer>
        </section>
      </Reveal>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4">
          <Reveal direction="up">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-gray-900">Explore Our Menu</h2>
              <p className="mt-2 text-gray-500">
                Discover our signature flavors, crafted to satisfy every craving.
              </p>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div className="mb-14">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="mb-1 h-1 w-12 rounded-full bg-orange-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Pizzas</h3>
                  <p className="text-sm text-gray-500">
                    Hand-tossed, fire-kissed, loaded with the finest toppings
                  </p>
                </div>
                <Link
                  href="/menu"
                  className="hidden items-center gap-1 text-sm font-medium text-orange-600 hover:underline sm:flex"
                >
                  View All <ArrowRight size={14} />
                </Link>
              </div>
              <StaggerContainer
                className="mb-4 grid gap-4 sm:grid-cols-3"
                staggerDelay={0.08}
                direction="alternate"
              >
                <MenuItemCard key={featuredPizza.id} item={featuredPizza} />
                {otherPizzas.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </StaggerContainer>
              <Link
                href="/menu"
                className="flex items-center justify-center gap-1 text-sm font-medium text-orange-600 hover:underline sm:hidden"
              >
                View All Pizzas <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div className="mb-14">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="mb-1 h-1 w-12 rounded-full bg-orange-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Sides &amp; Drinks</h3>
                  <p className="text-sm text-gray-500">
                    The perfect companion to your pizza
                  </p>
                </div>
                <Link
                  href="/menu"
                  className="hidden items-center gap-1 text-sm font-medium text-orange-600 hover:underline sm:flex"
                >
                  View All <ArrowRight size={14} />
                </Link>
              </div>
              <StaggerContainer
                className="grid gap-4 sm:grid-cols-2"
                staggerDelay={0.08}
                direction="alternate"
              >
                {sides.slice(0, 4).map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </StaggerContainer>
              <Link
                href="/menu"
                className="mt-2 flex items-center justify-center gap-1 text-sm font-medium text-orange-600 hover:underline sm:hidden"
              >
                View All Sides <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>

          <Reveal direction="up">
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="mb-1 h-1 w-12 rounded-full bg-orange-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Deals</h3>
                  <p className="text-sm text-gray-500">
                    Best value combos for you and your crew
                  </p>
                </div>
                <Link
                  href="/menu"
                  className="hidden items-center gap-1 text-sm font-medium text-orange-600 hover:underline sm:flex"
                >
                  View All <ArrowRight size={14} />
                </Link>
              </div>
              <StaggerContainer
                className="mb-4 grid gap-4 sm:grid-cols-3"
                staggerDelay={0.08}
                direction="alternate"
              >
                <MenuItemCard key={featuredDeal.id} item={featuredDeal} />
                {otherDeals.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </StaggerContainer>
              <Link
                href="/menu"
                className="flex items-center justify-center gap-1 text-sm font-medium text-orange-600 hover:underline sm:hidden"
              >
                View All Deals <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal direction="up">
        <section className="bg-orange-600 py-16">
          <div className="mx-auto max-w-4xl px-4 text-center text-white">
            <h2 className="mb-2 text-3xl font-bold">What Our Customers Say</h2>
            <p className="mb-10 text-orange-100">
              Here&apos;s what people are saying about Pees Pizza.
            </p>
            <StaggerContainer
              className="grid gap-6 sm:grid-cols-3"
              staggerDelay={0.12}
              direction="up"
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white/10 p-6 text-left backdrop-blur-sm transition-all hover:bg-white/20 hover:-translate-y-1"
                >
                  <Star className="mb-3 fill-yellow-400 text-yellow-400" size={20} />
                  <p className="mb-4 text-sm leading-relaxed text-orange-50">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-white">{t.author}</p>
                    <p className="text-xs text-orange-200">{t.source}</p>
                  </div>
                </div>
              ))}
            </StaggerContainer>
          </div>
        </section>
      </Reveal>

      <Reveal direction="up">
        <section className="bg-white py-16">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <h2 className="mb-2 text-3xl font-bold text-gray-900">Ready to Order?</h2>
            <p className="mb-8 text-gray-500">
              Craving pizza? Order via WhatsApp or give us a call — we&rsquo;ll have it ready
              for you!
            </p>
            <StaggerContainer
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
              staggerDelay={0.1}
              direction="up"
            >
              <a
                href="https://api.whatsapp.com/send?phone=233532636201&text=Hello%20Pees%20Pizza%2C%20I%27d%20like%20to%20place%20an%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-8 py-3.5 font-semibold text-white shadow-lg transition-all hover:bg-green-700 hover:shadow-xl hover:scale-105 active:scale-95"
              >
                <MessageCircle size={20} />
                Order on WhatsApp
              </a>
              <a
                href="tel:+233532636201"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-orange-600 px-8 py-3.5 font-semibold text-orange-600 transition-all hover:bg-orange-50 hover:scale-105 active:scale-95"
              >
                <Phone size={18} />
                Call 053 263 6201
              </a>
            </StaggerContainer>
          </div>
        </section>
      </Reveal>
    </div>
  )
}
