// @vitest-environment jsdom

/**
 * Sheet slots — one header, one scrolling body, one footer.
 *
 * Every side sheet in the app is built from the same three slots: the header
 * names the surface, the body is the ONLY scroller, and the footer pins the
 * actions. When each consumer padded its own body, two of them drifted (the
 * class-payment form had no horizontal padding at all while others worked
 * around the split with `-mx-4` / `<SheetFooter className="px-0">`). This file
 * pins the primitive and then guards every consumer by source scan so the
 * workarounds cannot come back.
 */

import { readFileSync, readdirSync } from "node:fs"
import path from "node:path"

import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it } from "vitest"

import {
  SHEET_BODY_CLASSES,
  SheetBody,
  SheetFooter,
  SheetHeader,
} from "./sheet"

const COMPONENTS_ROOT = path.resolve(import.meta.dirname, "..")
const SHEET_PRIMITIVE_PATH = path.join(COMPONENTS_ROOT, "ui", "sheet.tsx")

/**
 * Documented special cases (see DESIGN.md › Components › Sheets):
 * the mobile navigation panel is not a form sheet — it is padding-free by
 * design (`p-0`, `sr-only` header, its own nav item padding) — so the
 * standard body slot does not apply to it.
 */
const SPECIAL_CASE_CONSUMERS = new Set(["ui/sidebar/sidebar-root.tsx"])

function classTokens(classes: string): string[] {
  return classes.split(/\s+/).filter(Boolean)
}

function listFilesRecursively(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(dir, entry.name)
    if (entry.isDirectory()) return listFilesRecursively(absolute)
    return entry.isFile() ? [absolute] : []
  })
}

function toPosix(absolutePath: string): string {
  return path.relative(COMPONENTS_ROOT, absolutePath).split(path.sep).join("/")
}

/** Every component that renders `SheetContent`, tests excluded. */
function listSheetConsumers(): Array<{ file: string; source: string }> {
  return listFilesRecursively(COMPONENTS_ROOT)
    .filter((file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx"))
    .filter((file) => !SPECIAL_CASE_CONSUMERS.has(toPosix(file)))
    .map((file) => ({ file: toPosix(file), source: readFileSync(file, "utf8") }))
    .filter(({ source }) => /<SheetContent[\s>]/.test(source))
}

/** Every opening tag of `tagName` in a source file. */
function openingTags(source: string, tagName: string): string[] {
  return source.match(new RegExp(`<${tagName}\\b[\\s\\S]*?>`, "g")) ?? []
}

/** Every `SheetBody` element with its children. */
function sheetBodyBlocks(source: string): string[] {
  return source.match(/<SheetBody\b[\s\S]*?<\/SheetBody>/g) ?? []
}

let container: HTMLDivElement | null = null
let root: ReturnType<typeof createRoot> | null = null

function render(node: React.ReactElement): HTMLElement {
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => {
    root!.render(node)
  })
  return container
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  if (root) act(() => root!.unmount())
  container?.remove()
  container = null
  root = null
  document.body.innerHTML = ""
})

describe("SheetBody", () => {
  it("exports the standard body classes as a constant for form bodies", () => {
    const tokens = classTokens(SHEET_BODY_CLASSES)

    expect(tokens).toContain("px-4")
    expect(tokens).toContain("pb-4")
    expect(tokens).toContain("flex-1")
    expect(tokens).toContain("min-h-0")
    expect(tokens).toContain("flex-col")
    expect(tokens).toContain("overflow-y-auto")
  })

  it("renders the scroll slot with its own data-slot and the same classes", () => {
    const rendered = render(<SheetBody>Contenido</SheetBody>)
    const body = rendered.querySelector<HTMLElement>('[data-slot="sheet-body"]')

    expect(body).not.toBeNull()
    expect(body!.tagName).toBe("DIV")
    expect(classTokens(body!.className)).toEqual(classTokens(SHEET_BODY_CLASSES))
    expect(body!.textContent).toBe("Contenido")
  })
})

describe("SheetFooter", () => {
  it("separates itself from the body and stacks until it has room for a row", () => {
    const rendered = render(<SheetFooter>Acciones</SheetFooter>)
    const footer = rendered.querySelector<HTMLElement>('[data-slot="sheet-footer"]')
    const tokens = classTokens(footer!.className)

    expect(tokens).toContain("mt-auto")
    expect(tokens).toContain("border-t")
    expect(tokens).toContain("p-4")
    expect(tokens).toContain("flex-col-reverse")
    expect(tokens).toContain("sm:flex-row")
    expect(tokens).toContain("sm:justify-end")
  })
})

describe("SheetHeader", () => {
  it("keeps its own padding so the body never has to compensate", () => {
    const rendered = render(<SheetHeader>Título</SheetHeader>)
    const header = rendered.querySelector<HTMLElement>('[data-slot="sheet-header"]')

    expect(classTokens(header!.className)).toEqual([
      "flex",
      "flex-col",
      "gap-0.5",
      "p-4",
    ])
  })
})

describe("SheetContent", () => {
  it("clips its own overflow so the body, not the panel, scrolls", () => {
    const source = readFileSync(SHEET_PRIMITIVE_PATH, "utf8")

    expect(source).toMatch(/fixed z-50 flex flex-col gap-4[\s\S]*?overflow-hidden/)
  })
})

describe("sheet consumers", () => {
  const consumers = listSheetConsumers()

  it("finds every sheet consumer in components/", () => {
    // Guards the scan itself: a broken regex must not silently pass.
    expect(consumers.length).toBeGreaterThanOrEqual(20)
  })

  it.each(consumers.map(({ file }) => file))(
    "%s scrolls through the standard body slot",
    (file) => {
      const { source } = consumers.find((consumer) => consumer.file === file)!

      expect(
        source,
        `${file} must use SheetBody (div bodies) or SHEET_BODY_CLASSES (form bodies)`
      ).toMatch(/<SheetBody[\s>]|SHEET_BODY_CLASSES/)
      expect(source, `${file} must not cancel the body padding`).not.toContain(
        "-mx-4"
      )
      expect(
        source,
        `${file} must not pad the footer from the consumer side`
      ).not.toMatch(/<SheetFooter\s+className=/)
      expect(source, `${file} must not pad the footer from the consumer side`)
        .not.toContain('className="px-0"')
      expect(
        source,
        `${file} must not make the sheet panel the scroller`
      ).not.toMatch(/<SheetContent[\s\S]{0,300}?className="[^"]*overflow/)
    }
  )

  it.each(consumers.map(({ file }) => file))(
    "%s keeps its slots out of a padded body",
    (file) => {
      const { source } = consumers.find((consumer) => consumer.file === file)!
      const bodies = sheetBodyBlocks(source)

      // A form sheet is a padding-free column that OWNS the two slots: if the
      // form carried the padding, its SheetFooter would sit inside it and the
      // footer buttons would end up a second 16px further in than the fields.
      for (const formTag of openingTags(source, "form")) {
        for (const patch of [
          "px-4",
          "pb-4",
          "gap-4",
          "overflow-y-auto",
          "SHEET_BODY_CLASSES",
        ]) {
          expect(
            formTag,
            `${file} must not put ${patch} on the form that owns the slots`
          ).not.toContain(patch)
        }
        for (const columnToken of ["flex", "min-h-0", "flex-1", "flex-col"]) {
          expect(
            formTag,
            `${file} must keep the form a plain flex column (${columnToken})`
          ).toContain(columnToken)
        }
      }

      expect(
        bodies.length,
        `${file} must render its fields in a SheetBody`
      ).toBeGreaterThan(0)
      for (const body of bodies) {
        expect(
          body,
          `${file} must not nest the footer inside the padded body`
        ).not.toContain("<SheetFooter")
      }

      if (openingTags(source, "form").length > 0 && source.includes("<SheetFooter")) {
        expect(
          source.indexOf("<SheetFooter"),
          `${file} must keep the footer a sibling of the body, inside the form`
        ).toBeGreaterThan(source.lastIndexOf("</SheetBody>"))
        expect(
          source.indexOf("</form>"),
          `${file} must keep the footer inside the form that owns the slots`
        ).toBeGreaterThan(source.indexOf("<SheetFooter"))
      }
    }
  )
})
