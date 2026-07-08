"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { useCart } from "@/context/CartContext"
import { Phone, ShoppingBag, ArrowLeft, Check, CreditCard, MessageCircle, MapPin, Loader2 } from "lucide-react"
import Reveal from "@/components/Reveal"
import StaggerContainer from "@/components/StaggerContainer"
import PaystackCheckout from "@/components/PaystackCheckout"
import { saveOrder } from "@/lib/orders"

export default function OrderPage() {
  const { items, totalPrice, clearCart, hydrated } = useCart()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [branch, setBranch] = useState("")
  const [location, setLocation] = useState("")
  const [notes, setNotes] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [paymentRef, setPaymentRef] = useState("")
  const [locating, setLocating] = useState(false)
  const [locError, setLocError] = useState("")

  const branches = [
    { id: "teberebie", name: "Teberebie", address: "UMaT Campus, Teberebie" },
    { id: "brahabebom", name: "Brahabebom", address: "Opposite Morning Star Lodge" },
  ]

  const shareLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocError("Geolocation not supported on this device")
      return
    }
    setLocating(true)
    setLocError("")
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords
        const coords = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
            { headers: { "Accept-Language": "en" } }
          )
          const data = await res.json()
          const addr = data.address
          const landmark = addr?.amenity || addr?.tourism || addr?.shop || ""
          const parts = [
            addr?.road,
            addr?.suburb || addr?.neighbourhood,
            addr?.town || addr?.city || addr?.county,
            addr?.state || addr?.region,
          ].filter(Boolean)
          const street = parts.slice(0, 2).join(", ")
          const area = parts.slice(2).join(", ")
          let loc = ""
          if (landmark) {
            loc = `${landmark}, ${street}, ${area || ""} (${coords})`
          } else if (street) {
            loc = `${street}, ${area || ""} (${coords})`
          } else {
            loc = data.display_name || coords
          }
          setLocation(loc.replace(/, ,/g, ",").replace(/, $/, "").replace(/^, /, ""))
        } catch {
          setLocation(coords)
        }
        setLocating(false)
      },
      (err) => {
        setLocError(err.message)
        setLocating(false)
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 }
    )
  }, [])

  const formValid = name && phone && email && branch && location

  const branchLabel = branches.find((b) => b.id === branch)

  const buildOrderSummary = () =>
    items
      .map((i) => `${i.item.name} x${i.quantity} = GH₵${i.item.price * i.quantity}`)
      .join("\n")

  const buildWhatsAppUrl = useCallback(
    (paidRef = "") => {
      const orderSummary = buildOrderSummary()
      const header = paidRef
        ? `*[PAID] New Order - Pees Pizza*\n*Payment Ref: ${paidRef}*\n`
        : `*New Order - Pees Pizza*\n`
      const msg = encodeURIComponent(
        `${header}Branch: ${branchLabel?.name} (${branchLabel?.address})\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nDelivery Location: ${location}\nNotes: ${notes || "None"}\n\n*Items:*\n${orderSummary}\n\n*Total: GH₵${totalPrice}*`
      )
      return `https://api.whatsapp.com/send?phone=233532636201&text=${msg}`
    },
    [branch, name, phone, email, location, notes, totalPrice]
  )

  const saveOrderToDb = async (status: "paid" | "pending", ref = "") => {
    await saveOrder({
      branch: branchLabel?.name || "",
      branchAddress: branchLabel?.address || "",
      name,
      phone,
      email,
      location,
      notes,
      items,
      total: totalPrice,
      paymentRef: ref,
      status,
    })
  }

  const handleWhatsApp = async () => {
    if (!formValid) return
    await saveOrderToDb("pending")
    clearCart()
    window.location.href = buildWhatsAppUrl()
  }

  const handleCall = () => {
    if (!formValid) return
    clearCart()
    window.location.href = "tel:+233532636201"
  }

  const handlePaySuccess = async (reference: string) => {
    setPaymentRef(reference)
    await saveOrderToDb("paid", reference)
    setSubmitted(true)
    clearCart()
    setTimeout(() => {
      window.location.href = buildWhatsAppUrl(reference)
    }, 800)
  }

  if (hydrated && items.length === 0 && !submitted) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto mb-4 text-gray-300" />
        <h2 className="mb-2 text-2xl font-bold text-gray-900">Nothing to order</h2>
        <p className="mb-6 text-gray-500">Add items to your cart first.</p>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition-all hover:bg-orange-700 hover:scale-105 active:scale-95"
        >
          <ShoppingBag size={18} />
          Browse Menu
        </Link>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <Reveal direction="down">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
            <Check size={32} className="text-green-600" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            {paymentRef ? "Payment Successful!" : "Order Sent!"}
          </h2>
          <p className="mb-2 text-gray-500">
            {paymentRef ? "Redirecting to WhatsApp..." : "Opening WhatsApp..."}
          </p>
          {paymentRef && (
            <p className="mb-6 text-sm font-medium text-green-600">
              ✅ Payment Reference: {paymentRef}
            </p>
          )}
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition-all hover:bg-orange-700 hover:scale-105 active:scale-95"
          >
            Order Again
          </Link>
        </Reveal>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <Reveal direction="left">
        <Link
          href="/cart"
          className="mb-4 inline-flex items-center gap-1 text-sm text-orange-600 transition hover:underline hover:gap-2"
        >
          <ArrowLeft size={16} />
          Back to Cart
        </Link>
      </Reveal>

      <Reveal direction="down">
        <h1 className="mb-6 text-3xl font-bold text-gray-900">Checkout</h1>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <Reveal direction="up">
            <div className="rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-md">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">
                Your Details
              </h2>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    placeholder="054 764 1771"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Branch *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {branches.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBranch(b.id)}
                        className={`rounded-lg border-2 px-4 py-3 text-left transition-all active:scale-95 ${
                          branch === b.id
                            ? "border-orange-500 bg-orange-50 text-orange-700"
                            : "border-gray-200 bg-white text-gray-600 hover:border-orange-200"
                        }`}
                      >
                        <span className="block text-sm font-semibold">{b.name}</span>
                        <span className="block text-xs opacity-70">{b.address}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Delivery Location *
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                      placeholder="UMaT Campus or Brahabebom"
                    />
                    <button
                      type="button"
                      onClick={shareLocation}
                      disabled={locating}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg bg-orange-100 px-3 py-2.5 text-sm font-medium text-orange-700 transition hover:bg-orange-200 active:scale-95 disabled:opacity-50"
                    >
                      {locating ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <MapPin size={16} />
                      )}
                      GPS
                    </button>
                  </div>
                  {locError && (
                    <p className="mt-1 text-xs text-red-500">{locError}</p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Notes (optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-4 py-2.5 transition focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                    rows={3}
                    placeholder="Any special instructions..."
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-2">
          <Reveal direction="up" delay={0.15}>
            <div className="rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-md">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">
                Order Summary
              </h2>
              <div className="mb-4 flex flex-col gap-2">
                {items.map((i) => (
                  <div key={i.item.id} className="flex justify-between text-sm">
                    <span>
                      {i.item.name} x{i.quantity}
                    </span>
                    <span className="font-medium">GH₵{i.item.price * i.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="mb-6 border-t pt-3">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-orange-600">GH₵{totalPrice}</span>
                </div>
              </div>

              <StaggerContainer
                className="flex flex-col gap-3"
                staggerDelay={0.08}
                direction="up"
              >
                <PaystackCheckout
                  email={email}
                  amount={totalPrice}
                  onSuccess={handlePaySuccess}
                  disabled={!formValid}
                />

                <div className="relative flex items-center gap-2">
                  <span className="h-px flex-1 bg-gray-200" />
                  <span className="text-xs text-gray-400">Or pay on delivery</span>
                  <span className="h-px flex-1 bg-gray-200" />
                </div>

                <button
                  onClick={handleWhatsApp}
                  disabled={!formValid}
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition-all hover:bg-green-700 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
                >
                  <MessageCircle size={18} />
                  Order via WhatsApp
                </button>
                <button
                  onClick={handleCall}
                  disabled={!formValid}
                  className="flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-6 py-3 font-semibold text-white transition-all hover:bg-orange-700 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
                >
                  <Phone size={18} />
                  Call to Order
                </button>
              </StaggerContainer>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
