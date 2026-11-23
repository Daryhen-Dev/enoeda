// @vitest-environment jsdom

/**
 * MarketingPromociones — the /promociones page (odd/tasks/promociones.md T3).
 *
 * The offer's own arithmetic is the hero: pay one month, the second is free.
 * The flyer's JPEG is never page content, only a download; the disciplines
 * are a ruled index, not six equal cards; the page closes on the branches.
 */

import type { ComponentProps } from "react"
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import {
  MARKETING_PROMOCION_FLYER_PATH,
  MARKETING_WHATSAPP_PROMOCIONES_URL,
} from "@/components/marketing/shared/contact"

type LinkProps = ComponentProps<"a"> & { href: string }

vi.mock("next/link", () => ({
  // Render next/link as a plain anchor so hrefs stay queryable.
  default: ({ href, children, ...rest }: LinkProps) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))

vi.mock("next/image", () => ({
  default: () => {
    throw new Error("the promo page renders no image: the flyer is a download only")
  },
}))

import { MarketingPromociones } from "./promociones"
import PromocionesPage, { metadata } from "../../../app/(marketing)/promociones/page"

interface Rendered {
  container: HTMLElement
  unmount(): void
}

let rendered: Rendered | null = null

function render() {
  const container = document.createElement("div")
  document.body.append(container)
  const root = createRoot(container)
  act(() => {
    root.render(<MarketingPromociones />)
  })
  rendered = { container, unmount: () => act(() => root.unmount()) }
  return rendered
}

function anchors(): HTMLAnchorElement[] {
  return [...rendered!.container.querySelectorAll("a")] as HTMLAnchorElement[]
}

function whatsAppAnchors(scope: ParentNode): HTMLAnchorElement[] {
  return [...scope.querySelectorAll("a")].filter((anchor) =>
    (anchor.getAttribute("href") ?? "").startsWith("https://wa.me/")
  ) as HTMLAnchorElement[]
}

function hero(): HTMLElement {
  const first = rendered!.container.querySelector("main > section")
  if (!first) throw new Error("no hero section")
  return first as HTMLElement
}

function sectionById(id: string): HTMLElement {
  const section = rendered!.container.querySelector(`#${id}`)
  if (!section) throw new Error(`no section: ${id}`)
  return section as HTMLElement
}

beforeEach(() => {
  ;(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean })
    .IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  rendered?.unmount()
  rendered = null
  document.body.innerHTML = ""
})

describe("MarketingPromociones — the first viewport is the offer", () => {
  it("states the deal in one h1 that the hero announces, with no kicker above it", () => {
    render()
    const heading = rendered!.container.querySelector("h1")

    expect(heading).not.toBeNull()
    expect(rendered!.container.querySelectorAll("h1")).toHaveLength(1)
    expect(heading!.id).toBe("promociones-hero-heading")
    expect(hero().getAttribute("aria-labelledby")).toBe("promociones-hero-heading")

    // Nothing is announced before the headline: no eyebrow, no kicker.
    const walker = document.createTreeWalker(hero(), NodeFilter.SHOW_TEXT)
    const firstText = walker.nextNode()
    expect(firstText).not.toBeNull()
    expect(heading!.contains(firstText)).toBe(true)
  })

  it("splits the headline into the flyer's three lines, the last one accented", () => {
    render()
    const heading = rendered!.container.querySelector("h1")!
    const lines = [...heading.querySelectorAll("span")]

    expect(lines.map((line) => line.textContent)).toEqual([
      "PAGÁS UN MES.",
      "EL SEGUNDO",
      "VA GRATIS.",
    ])

    const headingClasses = heading.getAttribute("class") ?? ""
    expect(headingClasses).toContain("font-marketing-display")
    expect(headingClasses).toContain("leading-[0.78]")
    expect(headingClasses).toContain("tracking-[-0.025em]")

    expect(lines[2].getAttribute("class")).toContain("text-marketing-accent")
    expect(lines[0].getAttribute("class")).not.toContain("text-marketing-accent")
  })

  it("keeps the flyer's supporting line and hashtag under the headline", () => {
    render()
    const text = hero().textContent ?? ""

    expect(text).toContain("Entrena, aprende y crece con nosotros")
    expect(text).toContain("#TEAMENOEDA")
  })

  it("puts both the WhatsApp action and the flyer download inside the hero", () => {
    render()
    const heroAnchors = [...anchors()].filter((anchor) => hero().contains(anchor))

    const whatsApp = whatsAppAnchors(hero())
    expect(whatsApp).toHaveLength(1)
    expect(whatsApp[0].getAttribute("href")).toBe(MARKETING_WHATSAPP_PROMOCIONES_URL)
    expect(whatsApp[0].textContent).toBe("QUIERO EL SEGUNDO GRATIS")

    const download = heroAnchors.find(
      (anchor) => anchor.textContent === "DESCARGAR EL FOLLETO",
    )
    expect(download).toBeDefined()
    expect(download!.getAttribute("href")).toBe(MARKETING_PROMOCION_FLYER_PATH)
    expect(download!.hasAttribute("download")).toBe(true)
  })

  it("serves the flyer as a raw public media file, never as embedded artwork", () => {
    render()

    expect(MARKETING_PROMOCION_FLYER_PATH.startsWith("/media/")).toBe(true)
    expect(rendered!.container.querySelectorAll("img")).toHaveLength(0)
    expect(rendered!.container.querySelectorAll("picture")).toHaveLength(0)
  })
})

describe("MarketingPromociones — the disciplines are a ruled index", () => {
  it("lists the flyer's six lines in order, with the karate detail", () => {
    render()
    const rows = [...sectionById("disciplinas").querySelectorAll("li")]
    const names = ["Karate Shotokan", "Cinturones y grados", "Defensa personal", "Condición física", "Concentración y disciplina", "Meditación y Zen"]

    expect(rows).toHaveLength(names.length)
    expect(rows.map((row) => row.querySelectorAll("span")[0].textContent)).toEqual(names)
    expect(rows[0].textContent).toContain("Kihon, kata y kumite")
  })

  it("stays a list, not six equal cards", () => {
    render()
    const disciplines = sectionById("disciplinas")

    expect(disciplines.querySelector("ul")).not.toBeNull()
    expect(disciplines.querySelectorAll("article")).toHaveLength(0)
    expect(disciplines.querySelectorAll("li li")).toHaveLength(0)
  })

  it("says what the offer actually changes: nothing in class", () => {
    render()
    const text = sectionById("disciplinas").textContent ?? ""

    expect(text).toContain("LO QUE SE TRABAJA")
  })
})

describe("MarketingPromociones — closing and honesty rules", () => {
  it("closes on the branches with no second WhatsApp call", () => {
    render()
    const closing = sectionById("cierre")

    expect(whatsAppAnchors(closing)).toHaveLength(0)
    expect((closing.textContent ?? "").toUpperCase()).not.toContain("WHATSAPP")
    expect(whatsAppAnchors(rendered!.container)).toHaveLength(1)

    const sedes = [...closing.querySelectorAll("a")].find(
      (anchor) => anchor.getAttribute("href") === "/#sedes",
    )
    expect(sedes).toBeDefined()
    expect(sedes!.textContent).toBe("VER SEDES Y HORARIOS")
  })

  it("claims no branch coverage the flyer never stated", () => {
    render()
    const closing = sectionById("cierre").textContent ?? ""

    // The flyer says nothing about which branches honour the offer, so the
    // closing asks the visitor to confirm it instead of asserting coverage.
    expect(closing).toContain("ELEGÍ TU SEDE")
    expect(closing.toLowerCase()).toContain("consulta")
    expect(closing).not.toContain("ENTRAN")
  })

  it("labels every section it ships", () => {
    render()
    const sections = [...rendered!.container.querySelectorAll("main > section")]

    expect(sections.length).toBe(3)
    sections.forEach((section) => {
      const id = section.getAttribute("aria-labelledby")
      expect(id).toBeTruthy()
      expect(rendered!.container.querySelector(`#${id}`)).not.toBeNull()
      expect(["H1", "H2"]).toContain(rendered!.container.querySelector(`#${id}`)!.tagName)
    })
  })

  it("publishes no prices, discounts in numbers, dates or invented proof", () => {
    render()
    const text = rendered!.container.textContent ?? ""

    expect(text).not.toMatch(/[$€]|USD|\bprecio/i)
    expect(text).not.toMatch(/\d\s?%|\bdescuento/i)
    expect(text).not.toMatch(/\d{1,2}\/\d{1,2}|\b20\d{2}\b|\benero\b|\bfebrero\b|\bmarzo\b|\babril\b|\bmayo\b|\bjunio\b|\bjulio\b|\bagosto\b|\bseptiembre\b|\boctubre\b|\bnoviembre\b|\bdiciembre\b/i)
    expect(text).not.toMatch(/testimonio|opini[oó]n de|estrellas|calificaci/i)
    // No numerals at all: the ruled index is unordered, so it carries no 01..06.
    expect(text.match(/\d+/g) ?? []).toEqual([])
  })
})

describe("MarketingPromociones — route wrapper", () => {
  it("exports its own metadata and renders the marketing component", () => {
    expect(metadata.title).toContain("Promociones")
    expect(metadata.description).toBeTruthy()
    expect(typeof PromocionesPage).toBe("function")
  })
})
