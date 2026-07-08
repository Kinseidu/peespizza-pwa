"use client"

import { useRef, useEffect, useState, type ReactNode } from "react"

type Direction = "up" | "down" | "left" | "right" | "none"

interface RevealProps {
  children: ReactNode
  direction?: Direction
  delay?: number
  className?: string
  as?: "div" | "section" | "span"
  once?: boolean
}

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.unobserve(el)
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)

    const timeout = setTimeout(() => setVisible(true), 200)

    return () => {
      observer.disconnect()
      clearTimeout(timeout)
    }
  }, [once])

  const animMap: Record<Direction, string> = {
    up: "animate-fade-in-up",
    down: "animate-fade-in-down",
    left: "animate-fade-in-left",
    right: "animate-fade-in-right",
    none: "animate-fade-in",
  }

  return (
    <Tag
      ref={ref}
      className={`${className} ${visible ? animMap[direction] : "opacity-0"}`}
      style={{ animationDelay: `${delay}s`, animationFillMode: "forwards" }}
    >
      {children}
    </Tag>
  )
}
