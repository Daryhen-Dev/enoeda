// @vitest-environment jsdom

/**
 * MarketingPromo — the home band that advertises the running promotion.
 *
 * The band only announces and routes: the offer, its conditions and the
 * WhatsApp action live on /promociones, so this section never carries a price,
 * a date or an external call to action.
 */

import type { ComponentProps } from "react"
import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MarketingPromo } from "./promo"

type LinkProps = ComponentProps<"a"> & { href: string }

interface Rendered {
  container: HTMLElement
  unmount(): void
}

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }: LinkProps) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}))

let rendered: Rendered | null = null

function render() {
  const container = document.createElement("div")
  document.body.append(container)
  const root = createRoot(container)
  act(() => {
    root.render(<MarketingPromo />)
  })
  rendered = { container, unmount: () => act(() => root.unmount()) }
  return rendered
}

afterEach(() => {
  rendered?.unmount()
  rendered = null
  document.body.innerHTML = ""
})

describe("MarketingPromo — the announcement", () => {
  it("states the offer in the flyer's own terms", () => {
    render()
    const text = rendered!.container.textContent ?? ""

    expect(text).toContain("PAGÁS UN MES.")
    expect(text).toContain("EL SEGUNDO VA GRATIS.")
  })

  it("is one labelled section with its own heading", () => {
    render()
    const section = rendered!.container.querySelector("section")
    const id = section?.getAttribute("aria-labelledby")

    expect(id).toBeTruthy()
    expect(rendered!.container.querySelector(`#${id}`)?.tagName).toBe("H2")
  })
})

describe("MarketingPromo — routing only", () => {
  it("links to the promotion page and nowhere external", () => {
    render()
    const anchors = [...rendered!.container.querySelectorAll("a")]

    expect(anchors).toHaveLength(1)
    expect(anchors[0].getAttribute("href")).toBe("/promociones")
    expect(anchors[0].getAttribute("target")).toBeNull()
    expect(anchors[0].textContent).toBe("VER LA PROMOCIÓN")
  })

  it("carries no price, no date and no WhatsApp action of its own", () => {
    render()
    const text = rendered!.container.textContent ?? ""

    expect(text).not.toMatch(/[$€]|USD|\d\s?%|\b20\d{2}\b/i)
    expect(text.toLowerCase()).not.toContain("whatsapp")
  })
})
