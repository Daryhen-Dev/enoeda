// @vitest-environment jsdom

/**
 * RegisterClassPaymentDialog — the sheet body reported in the audit.
 *
 * "Registrar pago por clase" opened a sheet whose form had no horizontal
 * padding, so every field touched the sheet edges while every other sheet
 * padded its body. The form IS the body of this sheet (a form cannot be a
 * child of the div body and keep its submit wiring), so it must carry the
 * standard body classes, and its footer must keep cancel-first/primary-last.
 */

import { act } from "react"
import { createRoot } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { COMMON_MESSAGES, PAYMENT_MESSAGES } from "@/lib/localization/es-ec"
import { SHEET_BODY_CLASSES } from "@/components/ui/sheet"

const STUDENT_DISCIPLINE_ID = "dddddddd-1111-2222-8333-444444444444"
const BRANCH_ID = "bbbbbbbb-1111-2222-8333-444444444444"

const mocks = vi.hoisted(() => ({
  registerClassPayment: vi.fn(),
  refresh: vi.fn(),
  toastSuccess: vi.fn(),
}));

vi.mock("@/lib/domain/payments/actions", () => ({
  registerClassPayment: mocks.registerClassPayment,
}))
vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: mocks.refresh }),
}))
vi.mock("sonner", () => ({
  toast: { success: mocks.toastSuccess },
}))

import { RegisterClassPaymentDialog } from "./register-class-payment-dialog"

let container: HTMLDivElement | null = null
let root: ReturnType<typeof createRoot> | null = null

function render() {
  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() => {
    root!.render(
      <RegisterClassPaymentDialog
        studentDisciplineId={STUDENT_DISCIPLINE_ID}
        branchId={BRANCH_ID}
        open
        onOpenChange={vi.fn()}
        hideTrigger
      />
    )
  })
}

function sheet(): HTMLElement {
  return document.querySelector<HTMLElement>('[data-slot="sheet-content"]')!
}

function bodyForm(): HTMLFormElement {
  return sheet().querySelector<HTMLFormElement>("form")!
}

function classTokens(classes: string): string[] {
  return classes.split(/\s+/).filter(Boolean).sort()
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true
  vi.clearAllMocks()
  mocks.registerClassPayment.mockResolvedValue({
    success: true,
    data: { id: "payment-1" },
  })
})

afterEach(() => {
  if (root) act(() => root!.unmount())
  container?.remove()
  container = null
  root = null
  document.body.innerHTML = ""
})

describe("RegisterClassPaymentDialog sheet layout", () => {
  it("keeps the owning form a padding-free flex column", () => {
    render()

    expect(classTokens(bodyForm().className)).toEqual([
      "flex",
      "flex-1",
      "flex-col",
      "min-h-0",
    ])
  })

  it("renders the fields inside the standard body slot", () => {
    render()

    const form = bodyForm()
    const body = form.querySelector<HTMLElement>('[data-slot="sheet-body"]')

    expect(body).not.toBeNull()
    expect(body!.parentElement).toBe(form)
    expect(classTokens(body!.className)).toEqual(classTokens(SHEET_BODY_CLASSES))
    // The fields share the body's 16px inset instead of touching the edges.
    expect(body!.querySelector("#class-date")).not.toBeNull()
  })

  it("keeps the footer buttons out of the padded body", () => {
    render()

    const form = bodyForm()
    const body = form.querySelector<HTMLElement>('[data-slot="sheet-body"]')!
    const footer = form.querySelector<HTMLElement>('[data-slot="sheet-footer"]')

    expect(footer).not.toBeNull()
    expect(footer!.parentElement).toBe(form)
    expect(body.contains(footer)).toBe(false)
    // Same inset as the fields: the footer's own padding is not stacked on a padded body.
    expect(classTokens(footer!.className)).toContain("border-t")
  })

  it("keeps cancel first and the primary action last in the footer", () => {
    render()

    const footer = sheet().querySelector<HTMLElement>('[data-slot="sheet-footer"]')
    const buttons = [
      ...footer!.querySelectorAll<HTMLButtonElement>("button"),
    ]

    expect(buttons).toHaveLength(2)
    expect(buttons[0].textContent).toBe(COMMON_MESSAGES.CANCEL)
    expect(buttons[0].className).toContain("border-border")
    expect(buttons[0].type).toBe("button")
    expect(buttons[1].textContent).toBe(PAYMENT_MESSAGES.REGISTER_ACTION)
    expect(buttons[1].className).toContain("bg-primary")
    expect(buttons[1].type).toBe("submit")
  })
})
