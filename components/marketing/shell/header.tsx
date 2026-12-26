"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState, type KeyboardEvent } from "react"

import { MARKETING_WHATSAPP_URL } from "@/components/marketing/shared/contact"
import { MARKETING_NAVIGATION } from "@/components/marketing/shell/navigation"

const MOBILE_MENU_ID = "marketing-mobile-menu"
const DESKTOP_MEDIA_QUERY = "(min-width: 48rem)"

export function MarketingHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null)
  const lastMenuLinkRef = useRef<HTMLAnchorElement>(null)
  const mobileHomeLinkRef = useRef<HTMLAnchorElement>(null)
  const headerHomeLinkRef = useRef<HTMLAnchorElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const shouldRestoreFocusRef = useRef(true)
  const wasMenuOpenRef = useRef(false)

  useEffect(() => {
    if (isMenuOpen) {
      wasMenuOpenRef.current = true
      firstMenuLinkRef.current?.focus()
      return
    }

    if (wasMenuOpenRef.current && shouldRestoreFocusRef.current) {
      menuButtonRef.current?.focus()
    }

    shouldRestoreFocusRef.current = true
    wasMenuOpenRef.current = false
  }, [isMenuOpen])

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY)
    const closeMenuForDesktopViewport = () => {
      shouldRestoreFocusRef.current = false
      setIsMenuOpen(false)
      headerHomeLinkRef.current?.focus()
    }
    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMenuForDesktopViewport()
      }
    }

    if (mediaQuery.matches) {
      closeMenuForDesktopViewport()
      return
    }

    mediaQuery.addEventListener("change", handleMediaQueryChange)
    return () => mediaQuery.removeEventListener("change", handleMediaQueryChange)
  }, [isMenuOpen])

  function closeMenuAfterNavigation() {
    shouldRestoreFocusRef.current = false
    setIsMenuOpen(false)
  }

  function handleMobileMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      setIsMenuOpen(false)
    }
  }

  function trapFocusFromMobileHomeLink(event: KeyboardEvent<HTMLAnchorElement>) {
    if (event.key === "Tab" && event.shiftKey) {
      event.preventDefault()
      lastMenuLinkRef.current?.focus()
    }
  }

  function trapFocusFromLastMenuLink(event: KeyboardEvent<HTMLAnchorElement>) {
    if (event.key === "Tab" && !event.shiftKey) {
      event.preventDefault()
      mobileHomeLinkRef.current?.focus()
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-4 border-marketing-menu-border bg-marketing-surface/85 backdrop-blur-lg">
      <div className="mx-auto flex h-18 max-w-360 items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 xl:px-14">
        <Link
          aria-label="Ir al inicio de ENOEDA Dojo"
          className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-foreground"
          href="/"
          ref={headerHomeLinkRef}
        >
          <span className="font-marketing-logo text-xl xl:text-2xl whitespace-nowrap text-marketing-accent">
            Enoeda Dojo
          </span>
        </Link>

        <div className="hidden min-w-0 items-center gap-3 lg:gap-4 xl:gap-5 md:flex">
          <nav aria-label="Navegación principal" className="min-w-0">
            <ul className="flex items-center gap-2.5 lg:gap-4 xl:gap-5">
              {MARKETING_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <a
                    className="relative inline-block whitespace-nowrap font-marketing-body text-xs font-bold uppercase tracking-[0.06em] lg:tracking-[0.09em] xl:text-sm xl:tracking-[0.1em] text-marketing-menu-foreground transition-colors motion-reduce:transition-none after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-marketing-menu-border after:opacity-80 after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none hover:text-marketing-menu-border hover:after:scale-x-100 focus-visible:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-marketing-menu-foreground"
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            aria-label="Escribir por WhatsApp"
            className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap border-2 border-marketing-menu-border bg-marketing-accent px-2.5 py-1.5 font-marketing-display text-lg xl:px-3 xl:py-2 xl:text-xl tracking-[0.04em] text-marketing-foreground transition-colors hover:bg-marketing-menu-foreground hover:text-marketing-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-foreground motion-reduce:transition-none"
            href={MARKETING_WHATSAPP_URL}
          >
            ESCRIBIR
          </a>
        </div>

        <button
          aria-controls={MOBILE_MENU_ID}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Cerrar navegación" : "Abrir navegación"}
          className="grid size-11 place-items-center border-2 border-marketing-menu-border text-marketing-menu-foreground transition-colors hover:text-marketing-menu-border focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-foreground motion-reduce:transition-none md:hidden"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          ref={menuButtonRef}
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {isMenuOpen ? (
        <div
          aria-label="Navegación móvil"
          className="fixed inset-0 z-50 flex min-h-dvh flex-col bg-marketing-surface/90 px-5 py-6 text-marketing-menu-foreground backdrop-blur-xl sm:px-8"
          id={MOBILE_MENU_ID}
          onKeyDown={handleMobileMenuKeyDown}
          role="navigation"
        >
          <div className="flex items-center justify-between border-b-2 border-marketing-menu-border pb-5">
            <Link
              aria-label="Ir al inicio de ENOEDA Dojo"
              className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-border"
              href="/"
              onClick={closeMenuAfterNavigation}
              onKeyDown={trapFocusFromMobileHomeLink}
              ref={mobileHomeLinkRef}
            >
              <span className="font-marketing-logo text-2xl whitespace-nowrap text-marketing-accent">
                Enoeda Dojo
              </span>
            </Link>
            <button
              aria-label="Cerrar navegación"
              className="grid size-11 place-items-center border-2 border-marketing-menu-border text-marketing-menu-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-border"
              onClick={() => setIsMenuOpen(false)}
              type="button"
            >
              <X aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Destinos de la navegación móvil" className="my-auto">
            <ul className="space-y-5">
              {MARKETING_NAVIGATION.map((item, index) => (
                <li key={item.href}>
                  <a
                    className="block border-b-2 border-marketing-menu-border pb-4 font-marketing-display text-6xl leading-none tracking-[0.02em] text-marketing-menu-foreground transition-colors hover:text-marketing-menu-border focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-marketing-menu-border motion-reduce:transition-none"
                    href={item.href}
                    onClick={closeMenuAfterNavigation}
                    onKeyDown={
                      index === MARKETING_NAVIGATION.length - 1
                        ? trapFocusFromLastMenuLink
                        : undefined
                    }
                    ref={
                      index === 0
                        ? firstMenuLinkRef
                        : index === MARKETING_NAVIGATION.length - 1
                          ? lastMenuLinkRef
                          : undefined
                    }
                  >
                    {item.label.toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="font-marketing-body text-sm font-bold uppercase tracking-[0.16em]">
            Disciplina en movimiento
          </p>
        </div>
      ) : null}
    </header>
  )
}
