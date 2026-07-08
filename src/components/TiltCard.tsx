"use client"

import { useRef, type ReactNode, type MouseEvent } from "react"

interface TiltCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

export default function TiltCard({ children, className = "", maxTilt = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rafId = useRef(0)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    cancelAnimationFrame(rafId.current)

    rafId.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = ((y - centerY) / centerY) * -maxTilt
      const rotateY = ((x - centerX) / centerX) * maxTilt

      el.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
    })
  }

  const handleMouseLeave = () => {
    const el = ref.current
    if (!el) return
    cancelAnimationFrame(rafId.current)
    el.style.transition = "transform 0.4s ease-out"
    el.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg)"
    el.addEventListener("transitionend", () => { el.style.transition = "" }, { once: true })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{ willChange: "transform" }}
    >
      {children}
    </div>
  )
}
