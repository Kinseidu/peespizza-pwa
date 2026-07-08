"use client"

import { useState, useCallback, type ReactNode } from "react"
import { CreditCard, Loader } from "lucide-react"

declare global {
  interface Window {
    PaystackPop: {
      setup: (config: PaystackConfig) => { openIframe: () => void }
    }
  }
}

interface PaystackConfig {
  key: string
  email: string
  amount: number
  currency: string
  ref: string
  metadata?: Record<string, unknown>
  callback: (response: { reference: string; status: string }) => void
  onClose: () => void
}

interface PaystackCheckoutProps {
  email: string
  amount: number
  onSuccess: (reference: string) => void
  disabled?: boolean
  children?: ReactNode
}

function loadScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window.PaystackPop !== "undefined") {
      resolve(true)
      return
    }
    const script = document.createElement("script")
    script.src = "https://js.paystack.co/v1/inline.js"
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export default function PaystackCheckout({
  email,
  amount,
  onSuccess,
  disabled = false,
  children,
}: PaystackCheckoutProps) {
  const [loading, setLoading] = useState(false)

  const pay = useCallback(async () => {
    const key = process.env.NEXT_PUBLIC_PAYSTACK_KEY
    if (!key || key === "pk_test_placeholder_replace_with_your_key") {
      alert("Paystack is not configured. Please set NEXT_PUBLIC_PAYSTACK_KEY in .env.local")
      return
    }

    setLoading(true)
    const loaded = await loadScript()
    setLoading(false)

    if (!loaded) {
      alert("Failed to load payment gateway. Please try again.")
      return
    }

    const ref = `PEEZ-${Date.now()}-${Math.floor(Math.random() * 1000)}`

    const handler = window.PaystackPop.setup({
      key,
      email,
      amount: Math.round(amount * 100),
      currency: "GHS",
      ref,
      metadata: {
        custom_fields: [
          {
            display_name: "Order",
            variable_name: "order",
            value: `Pees Pizza Order - GHS ${amount}`,
          },
        ],
      },
      callback: (response) => {
        onSuccess(response.reference)
      },
      onClose: () => {},
    })

    handler.openIframe()
  }, [email, amount, onSuccess])

  return (
    <button
      onClick={pay}
      disabled={disabled || loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:bg-indigo-700 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
    >
      {loading ? (
        <Loader size={18} className="animate-spin" />
      ) : (
        <CreditCard size={18} />
      )}
      {children || "Pay with Card / Mobile Money"}
    </button>
  )
}
