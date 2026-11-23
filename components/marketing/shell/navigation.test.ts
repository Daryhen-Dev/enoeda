import { describe, expect, it } from "vitest"

import { MARKETING_NAVIGATION } from "./navigation"

describe("MARKETING_NAVIGATION", () => {
  it("contains only the approved navigation destinations", () => {
    expect(MARKETING_NAVIGATION.map((item) => item.href)).toEqual([
      "/#dojo",
      "/el-camino",
      "/legado",
      "/karate",
      "/kickboxing",
      "/promociones",
      "/#maestros",
      "/#sedes",
    ])
  })

  it("labels the approved destinations in order", () => {
    expect(MARKETING_NAVIGATION.map((item) => item.label)).toEqual([
      "El dojo",
      "El camino",
      "El legado",
      "Karate",
      "Kickboxing",
      "Promociones",
      "Maestros",
      "Sedes",
    ])
  })
})
