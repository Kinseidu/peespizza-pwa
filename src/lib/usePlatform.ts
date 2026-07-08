"use client"

import { useState, useEffect } from "react"

export function usePlatform() {
  const [isNative, setIsNative] = useState(false)

  useEffect(() => {
    const cap = (window as any).Capacitor
    setIsNative(!!cap && cap.isNativePlatform())
  }, [])

  return { isNative }
}
