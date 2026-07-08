import { supabase } from "./supabase"

export interface SavedOrder {
  id: string
  branch: string
  branch_address: string
  name: string
  phone: string
  email: string
  location: string
  notes: string
  items: { item: { id: string; name: string; price: number; image?: string; category: string }; quantity: number }[]
  total: number
  payment_ref: string
  status: "paid" | "pending" | "completed"
  created_at: string
}

export async function saveOrder(order: {
  branch: string
  branchAddress: string
  name: string
  phone: string
  email: string
  location: string
  notes: string
  items: SavedOrder["items"]
  total: number
  paymentRef: string
  status: "paid" | "pending"
}) {
  const { error } = await supabase.from("orders").insert({
    branch: order.branch,
    branch_address: order.branchAddress,
    name: order.name,
    phone: order.phone,
    email: order.email,
    location: order.location,
    notes: order.notes,
    items: order.items,
    total: order.total,
    payment_ref: order.paymentRef,
    status: order.status,
  })
  if (error) console.error("Failed to save order:", error.message)
}

export async function getOrders(): Promise<SavedOrder[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
  if (error) {
    console.error("Failed to fetch orders:", error.message)
    return []
  }
  return (data as SavedOrder[]) || []
}

export async function updateOrderStatus(id: string, status: "paid" | "pending" | "completed") {
  const { error } = await supabase.from("orders").update({ status }).eq("id", id)
  if (error) console.error("Failed to update order:", error.message)
}

export async function signIn(email: string, password: string) {
  return supabase.auth.signInWithPassword({ email, password })
}

export async function signUp(email: string, password: string) {
  return supabase.auth.signUp({ email, password })
}

export async function signOut() {
  return supabase.auth.signOut()
}

export async function updatePassword(newPassword: string) {
  return supabase.auth.updateUser({ password: newPassword })
}

export async function getSession() {
  return supabase.auth.getSession()
}
