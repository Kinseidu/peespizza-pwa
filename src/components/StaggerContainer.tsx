"use client"

import { useRef, useEffect, useState, Children, cloneElement, type ReactElement, type ReactNode } from "react"

type Direction = "up" | "down" | "left" | "right" | "none"

interface StaggerContainerProps {
  children: ReactNode
  className?: string
  staggerDelay?: number
  direction?: Direction | "alternate"
  threshold?: number
}

export default function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
  direction = "up",
  threshold = 0.1,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )

    observer.observe(el)

    const timeout = setTimeout(() => setVisible(true), 200)

    return () => {
      observer.disconnect()
      clearTimeout(timeout)
    }
  }, [threshold])

  const animMap: Record<string, string> = {
    up: "animate-fade-in-up",
    down: "animate-fade-in-down",
    left: "animate-fade-in-left",
    right: "animate-fade-in-right",
    none: "animate-fade-in",
  }

  return (
    <div ref={ref} className={className}>
      {Children.map(children, (child, i) => {
        if (!child || typeof child !== "object") return child
        const c = child as ReactElement<{ className?: string }>

        const dir = direction === "alternate"
          ? (i % 2 === 0 ? "left" : "right")
          : direction

        return cloneElement(c, {
          className: `${c.props.className || ""} ${visible ? animMap[dir] : "opacity-0"}`,
          style: {
            ...(c.props as any).style,
            animationDelay: `${i * staggerDelay}s`,
            animationFillMode: "forwards" as const,
          },
        })
      })}
    </div>
  )
}
