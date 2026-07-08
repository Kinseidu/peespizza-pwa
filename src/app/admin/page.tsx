"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { getOrders, updateOrderStatus, signIn, signUp, signOut, getSession, updatePassword } from "@/lib/orders"
import type { SavedOrder } from "@/lib/orders"
import { ArrowLeft, Check, Clock, Search, ChevronDown, ChevronUp, LogOut, Mail, Lock, Loader2, Download } from "lucide-react"

function playAlert() {
  try {
    const ctx = new AudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.frequency.value = 800
    osc.type = "sine"
    gain.gain.value = 0.3
    osc.start()
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)
    osc.stop(ctx.currentTime + 0.4)
  } catch {}
}

function exportCSV(orders: SavedOrder[]) {
  const rows = [["Date", "Name", "Phone", "Email", "Branch", "Location", "Items", "Total", "Payment Ref", "Status"]]
  orders.forEach((o) => {
    const itemsStr = o.items?.map((i: any) => `${i.item?.name} x${i.quantity}`).join("; ") || ""
    rows.push([
      new Date(o.created_at).toLocaleString("en-GB"),
      o.name,
      o.phone,
      o.email,
      o.branch,
      o.location,
      itemsStr,
      `GH₵${o.total}`,
      o.payment_ref || "",
      o.status,
    ])
  })
  const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n")
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `peespizza-orders-${new Date().toISOString().slice(0, 10)}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default function AdminPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState<SavedOrder[]>([])
  const prevCount = useRef(0)
  const [search, setSearch] = useState("")
  const [expanded, setExpanded] = useState<string | null>(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [authError, setAuthError] = useState("")
  const [signingIn, setSigningIn] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const [showChangePwd, setShowChangePwd] = useState(false)
  const [newPwd, setNewPwd] = useState("")
  const [pwdMsg, setPwdMsg] = useState("")

  useEffect(() => {
    getSession().then(({ data }) => {
      setUser(data.session?.user || null)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    if (!user) return
    const fetchOrders = async () => {
      const result = await getOrders()
      if (result.length > prevCount.current && prevCount.current > 0) {
        playAlert()
      }
      prevCount.current = result.length
      setOrders(result)
    }
    fetchOrders()
    const id = setInterval(fetchOrders, 15000)
    return () => clearInterval(id)
  }, [user])

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setSigningIn(true)
    setAuthError("")
    if (isSignUp) {
      const { error } = await signUp(email, password)
      if (error) {
        setAuthError(error.message)
      } else {
        setAuthError("Account created! Check your email to confirm, or try signing in.")
        setIsSignUp(false)
      }
    } else {
      const { error } = await signIn(email, password)
      if (error) {
        setAuthError(error.message)
      } else {
        const { data } = await getSession()
        setUser(data.session?.user || null)
      }
    }
    setSigningIn(false)
  }

  const handleSignOut = async () => {
    await signOut()
    setUser(null)
    setOrders([])
    prevCount.current = 0
  }

  const handleChangePwd = async () => {
    if (!newPwd || newPwd.length < 6) { setPwdMsg("Minimum 6 characters"); return }
    const { error } = await updatePassword(newPwd)
    setPwdMsg(error ? error.message : "Password updated!")
    if (!error) setNewPwd("")
  }

  const markCompleted = async (id: string) => {
    await updateOrderStatus(id, "completed")
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: "completed" as const } : o)))
  }

  const pendingCount = orders.filter((o) => o.status !== "completed").length
  const filtered = orders.filter((o) =>
    [o.name, o.phone, o.email, o.payment_ref, o.branch].some((f) =>
      f?.toLowerCase().includes(search.toLowerCase())
    )
  )

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <Loader2 size={32} className="animate-spin text-orange-600" />
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
          <h1 className="mb-6 text-center text-2xl font-bold text-gray-900">Admin Login</h1>
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-xl border border-gray-300 px-10 py-3 outline-none focus:border-orange-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-xl border border-gray-300 px-10 py-3 outline-none focus:border-orange-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {authError && (
              <p className={`text-sm ${authError.includes("created") ? "text-green-600" : "text-red-500"}`}>{authError}</p>
            )}
            <button
              type="submit"
              disabled={signingIn}
              className="w-full rounded-xl bg-orange-600 py-3 font-semibold text-white transition hover:bg-orange-700 disabled:opacity-50"
            >
              {signingIn ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
            </button>
          </form>
          <p className="mt-4 text-center text-sm text-gray-400">
            {isSignUp ? "Already have an account?" : "First time?"}{" "}
            <button
              type="button"
              onClick={() => { setIsSignUp(!isSignUp); setAuthError("") }}
              className="font-medium text-orange-600 underline hover:text-orange-700"
            >
              {isSignUp ? "Sign In" : "Create Account"}
            </button>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-4">
      <div className="sticky top-0 z-10 border-b bg-white px-4 py-3 shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center gap-3">
          <Link href="/" className="text-gray-500 transition hover:text-gray-700">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-lg font-bold text-gray-900">Orders</h1>
          {pendingCount > 0 && (
            <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-semibold text-orange-700">
              {pendingCount} pending
            </span>
          )}
          <span className="text-sm text-gray-400">{orders.length} total</span>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => exportCSV(filtered)}
              className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 transition hover:bg-gray-100"
            >
              <Download size={14} />
              CSV
            </button>
            <button
              onClick={() => setShowChangePwd(!showChangePwd)}
              className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 transition hover:bg-gray-100"
            >
              Change Password
            </button>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-600 transition hover:bg-gray-100"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </div>
        {showChangePwd && (
          <div className="mx-auto mt-2 flex max-w-4xl items-center gap-2">
            <input
              type="password"
              placeholder="New password (min 6 chars)"
              className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-sm outline-none focus:border-orange-400"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
            />
            <button
              onClick={handleChangePwd}
              className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-700"
            >
              Update
            </button>
            {pwdMsg && <span className={`text-sm ${pwdMsg.includes("updated") ? "text-green-600" : "text-red-500"}`}>{pwdMsg}</span>}
          </div>
        )}
        <div className="relative mx-auto mt-2 max-w-4xl">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search orders..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-orange-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-3 px-4 py-6">
        {filtered.length === 0 && (
          <p className="py-20 text-center text-gray-400">No orders found.</p>
        )}
        {filtered.map((order) => (
          <div key={order.id} className="rounded-xl bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900">{order.name}</h3>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      order.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : order.status === "paid"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {order.status === "completed" ? (
                      <><Check size={12} /> Completed</>
                    ) : order.status === "paid" ? (
                      <><Clock size={12} /> Paid</>
                    ) : (
                      <><Clock size={12} /> Pending</>
                    )}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-gray-500">{order.phone}</p>
                <p className="text-sm text-gray-500">{order.branch} — {order.branch_address}</p>
                {order.location && (
                  <p className="truncate text-sm text-gray-400">{order.location}</p>
                )}
                <p className="mt-1 text-xs text-gray-400">
                  {new Date(order.created_at).toLocaleString("en-GB", {
                    day: "numeric", month: "short", year: "numeric",
                    hour: "2-digit", minute: "2-digit",
                  })}
                </p>
              </div>
              <div className="ml-4 text-right">
                <p className="text-lg font-bold text-orange-600">GH₵{order.total}</p>
                {order.payment_ref && (
                  <p className="mt-0.5 text-xs text-gray-400">Ref: {order.payment_ref.slice(-8)}</p>
                )}
                {order.status !== "completed" && (
                  <button
                    onClick={() => markCompleted(order.id)}
                    className="mt-2 rounded-lg bg-green-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-green-700"
                  >
                    Mark Done
                  </button>
                )}
              </div>
            </div>

            <button
              onClick={() => setExpanded(expanded === order.id ? null : order.id)}
              className="mt-2 flex items-center gap-1 text-xs font-medium text-orange-600 transition hover:text-orange-700"
            >
              {expanded === order.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {expanded === order.id ? "Hide Items" : "Show Items"}
            </button>

            {expanded === order.id && (
              <div className="mt-2 rounded-lg bg-gray-50 p-3 text-sm">
                {order.email && <p><span className="font-medium">Email:</span> {order.email}</p>}
                <p><span className="font-medium">Notes:</span> {order.notes || "None"}</p>
                <div className="mt-2 space-y-1 border-t border-gray-200 pt-2">
                  {order.items?.map((i: any, idx: number) => i?.item?.name ? (
                    <p key={idx} className="flex justify-between text-gray-700">
                      <span>{i.item.name} x{i.quantity}</span>
                      <span>GH₵{i.item.price * i.quantity}</span>
                    </p>
                  ) : null)}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
