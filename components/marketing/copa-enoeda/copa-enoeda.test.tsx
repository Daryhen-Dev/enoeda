// @vitest-environment jsdom

import type { ComponentProps } from "react"
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import {
  MARKETING_COPA_CATEGORIES_PDF_PATH,
  MARKETING_WHATSAPP_COPA_URL,
} from "@/components/marketing/shared/contact"

type LinkProps = ComponentProps<"a"> & { href: string }
type ImageProps = ComponentProps<"img"> & {
  src: string | { src: string }
  fill?: boolean
  priority?: boolean
}

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: LinkProps) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))

vi.mock("next/image", () => ({
  default: ({ alt, className, src }: ImageProps) => {
    const resolvedSrc = typeof src === "string" ? src : src.src
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={alt} className={className} src={resolvedSrc} />
  },
}))

import CopaEnoedaPage, { metadata } from "../../../app/(marketing)/copa-enoeda/page"
import { MarketingCopaEnoeda } from "./copa-enoeda"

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
    root.render(<MarketingCopaEnoeda />)
  })
  rendered = { container, unmount: () => act(() => root.unmount()) }
  return rendered
}

function getInput(selector: string): HTMLInputElement {
  const input = rendered!.container.querySelector<HTMLInputElement>(selector)
  if (!input) throw new Error(`missing input: ${selector}`)
  return input
}

function setInputValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )?.set
  act(() => {
    setter?.call(input, value)
    input.dispatchEvent(new Event("input", { bubbles: true }))
  })
}

beforeEach(() => {
  ;(
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  rendered?.unmount()
  rendered = null
  document.body.innerHTML = ""
})

describe("MarketingCopaEnoeda — structure and accessibility", () => {
  it("renders a single h1 as the first text node in the hero with no kicker above any section heading", () => {
    render()
    const sections = [...rendered!.container.querySelectorAll("main > section")]
    expect(sections).toHaveLength(6)

    const h1s = rendered!.container.querySelectorAll("h1")
    expect(h1s).toHaveLength(1)

    for (const section of sections) {
      const labelledBy = section.getAttribute("aria-labelledby")
      expect(labelledBy).toBeTruthy()
      const heading = rendered!.container.querySelector(`#${labelledBy}`)
      expect(heading).not.toBeNull()
      expect(["H1", "H2"]).toContain(heading!.tagName)

      const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT)
      let firstNonEmptyText: Node | null = null
      while (walker.nextNode()) {
        if ((walker.currentNode.textContent ?? "").trim().length > 0) {
          firstNonEmptyText = walker.currentNode
          break
        }
      }
      expect(firstNonEmptyText).not.toBeNull()
      expect(heading!.contains(firstNonEmptyText)).toBe(true)
    }
  })

  it("wires the WhatsApp inquiry CTA and downloadable official categories PDF", () => {
    render()
    const anchors = [...rendered!.container.querySelectorAll("a")]

    const whatsAppLinks = anchors.filter(
      (anchor) => anchor.getAttribute("href") === MARKETING_WHATSAPP_COPA_URL,
    )
    expect(whatsAppLinks.length).toBeGreaterThanOrEqual(1)

    const pdfLinks = anchors.filter(
      (anchor) =>
        anchor.getAttribute("href") === MARKETING_COPA_CATEGORIES_PDF_PATH &&
        anchor.hasAttribute("download"),
    )
    expect(pdfLinks.length).toBeGreaterThanOrEqual(1)
  })

  it("publishes no invented dates, prices, or testimonials", () => {
    render()
    const text = rendered!.container.textContent ?? ""

    expect(text).not.toMatch(/[$€]|USD|\b\d+\s?dólar/i)
    expect(text).not.toMatch(
      /\b20\d{2}\b|\benero\b|\bfebrero\b|\bmarzo\b|\babril\b|\bmayo\b|\bjunio\b|\bjulio\b|\bagosto\b|\bseptiembre\b|\boctubre\b|\bnoviembre\b|\bdiciembre\b/i,
    )
    expect(text).not.toMatch(/testimonio|opini[oó]n de|estrellas/i)
  })
})

describe("MarketingCopaEnoeda — interactive category explorer", () => {
  it("shows a concise preview per division tab while keeping global search across all 252 codes", () => {
    render()
    const tablist = rendered!.container.querySelector('[role="tablist"]')
    expect(tablist).not.toBeNull()

    const tabs = [...tablist!.querySelectorAll<HTMLButtonElement>('[role="tab"]')]
    expect(tabs).toHaveLength(6)

    const panel = rendered!.container.querySelector("#copa-categories-panel")!
    expect(panel.querySelectorAll("li").length).toBeLessThanOrEqual(5)
    expect(panel.textContent).toContain("Mostrando 5 de 28 categorías")
    expect(panel.textContent).toContain("E001")
    expect(panel.textContent).toContain("A3")

    act(() => {
      tabs[1].click()
    })
    expect(panel.querySelectorAll("li").length).toBeLessThanOrEqual(4)
    expect(panel.textContent).toContain("12–13 años")
    expect(panel.textContent).toContain("A27")

    act(() => {
      tabs[2].click()
    })
    expect(panel.querySelectorAll("li").length).toBeLessThanOrEqual(4)
    expect(panel.textContent).toContain("B143")

    act(() => {
      tabs[3].click()
    })
    expect(panel.querySelectorAll("li").length).toBeLessThanOrEqual(4)
    expect(panel.textContent).toContain("B163")

    act(() => {
      tabs[4].click()
    })
    expect(panel.querySelectorAll("li").length).toBeLessThanOrEqual(4)
    expect(panel.textContent).toContain("K21")
    expect(panel.textContent).toContain("Mostrando 4 de 8 categorías")

    act(() => {
      tabs[5].click()
    })
    expect(panel.querySelectorAll("li").length).toBeLessThanOrEqual(4)
    expect(panel.textContent).toContain("E011")

    const searchInput = getInput("#copa-category-search")
    setInputValue(searchInput, "A82")
    expect(panel.textContent).toContain("K50")
    expect(panel.textContent).toContain("Sordolímpicos")

    setInputValue(searchInput, "B143")
    expect(panel.textContent).toContain("Senior (18+)")
    expect(panel.textContent).toContain("A58")

    setInputValue(searchInput, "K23")
    expect(panel.textContent).toContain("Autismo")
    expect(panel.textContent).toContain("A71")

    setInputValue(searchInput, "CODIGO_INEXISTENTE_999")
    expect(panel.textContent).toContain("NO HAY CATEGORÍAS CON ESOS FILTROS.")

    const resetButton = [...panel.querySelectorAll("button")].find((button) =>
      (button.textContent ?? "").includes("Limpiar filtros"),
    )
    expect(resetButton).toBeDefined()
    act(() => {
      resetButton!.click()
    })
    expect(panel.textContent).toContain("E011")
  })

  it("keeps scroll-reveal containers visible by default when IntersectionObserver is unavailable", () => {
    render()
    const revealNodes = [
      ...rendered!.container.querySelectorAll<HTMLElement>("[data-reveal-state]"),
    ]
    expect(revealNodes.length).toBeGreaterThanOrEqual(4)
    for (const node of revealNodes) {
      expect(node.dataset.revealState).toBe("visible")
    }
  })
})

describe("CopaEnoedaPage — route wrapper", () => {
  it("exports metadata with Open Graph and Twitter logo preview and renders the landing component", () => {
    expect(metadata.title).toContain("III Copa Keinosuke Enoeda")
    expect(metadata.description).toBeTruthy()
    expect(metadata.openGraph?.images).toEqual([
      expect.objectContaining({
        url: "/media/og-enoeda-logo.jpg",
        width: 1200,
        height: 630,
      }),
    ])
    expect(metadata.twitter).toMatchObject({
      card: "summary_large_image",
      images: ["/media/og-enoeda-logo.jpg"],
    })
    expect(typeof CopaEnoedaPage).toBe("function")
  })
})
