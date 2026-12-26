"use client"

import { useEffect, useRef, type ReactNode } from "react"

import copaStyles from "./copa-enoeda.module.css"

type RevealVariant = "rise" | "list" | "gallery"

interface CopaRevealProps {
  children: ReactNode
  className?: string
  variant?: RevealVariant
}

const VARIANT_CLASSES: Record<RevealVariant, string> = {
  rise: copaStyles.revealRise,
  list: copaStyles.revealList,
  gallery: copaStyles.revealGallery,
}

export function CopaReveal({
  children,
  className,
  variant = "rise",
}: CopaRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined"
    ) {
      element.dataset.revealState = "visible"
      return
    }

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      element.dataset.revealState = "visible"
      return
    }

    const rect = element.getBoundingClientRect()
    if (rect.top <= window.innerHeight * 0.92) {
      element.dataset.revealState = "visible"
      return
    }

    element.dataset.revealState = "pending"

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.dataset.revealState = "visible"
            observer.disconnect()
            break
          }
        }
      },
      {
        threshold: 0.14,
        rootMargin: "0px 0px -6% 0px",
      },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const classes = className
    ? `${VARIANT_CLASSES[variant]} ${className}`
    : VARIANT_CLASSES[variant]

  return (
    <div className={classes} ref={containerRef}>
      {children}
    </div>
  )
}
