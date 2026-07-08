"use client"

import { usePlatform } from "@/lib/usePlatform"
import type { ReactNode } from "react"

export default function MainContent({ children }: { children: ReactNode }) {
  const { isNative } = usePlatform()

  return (
    <main className={`flex-1 ${isNative ? "pb-[68px]" : ""}`}>
      {children}
    </main>
  )
}
