import { describe, expect, it } from "vitest"

import {
  EXHIBITION_CATEGORIES,
  PARA_KARATE_CATEGORIES,
  STANDARD_CATEGORIES,
  TEAM_CATEGORIES,
  filterCopaCategories,
  getAllCategoryCodes,
} from "./copa-categories"

describe("III Copa Keinosuke Enoeda — official PDF category catalog", () => {
  it("contains every single code from A3..A82, B3..B163, and E001..E011 with zero gaps or duplicates", () => {
    const allCodes = getAllCategoryCodes()
    const uniqueCodes = new Set(allCodes)

    expect(allCodes).toHaveLength(252)
    expect(uniqueCodes.size).toBe(252)

    const expectedKata = Array.from({ length: 80 }, (_, index) => `A${index + 3}`)
    const expectedKumite = Array.from({ length: 161 }, (_, index) => `B${index + 3}`)
    const expectedSpecial = Array.from(
      { length: 11 },
      (_, index) => `E${String(index + 1).padStart(3, "0")}`,
    )

    for (const code of [...expectedKata, ...expectedKumite, ...expectedSpecial]) {
      expect(uniqueCodes.has(code)).toBe(true)
    }
  })

  it("matches exact PDF checkpoints across every division", () => {
    expect(EXHIBITION_CATEGORIES.map((entry) => entry.kumiteCode)).toEqual([
      "E001",
      "E002",
      "E003",
      "E004",
    ])

    const seniorExpertMale = STANDARD_CATEGORIES.find(
      (group) =>
        group.division === "senior" &&
        group.level === "Expertos" &&
        group.gender === "Masculino",
    )
    expect(seniorExpertMale?.kataCode).toBe("A58")
    expect(seniorExpertMale?.kumite).toEqual([
      { code: "B139", weightLabel: "-60 Kg" },
      { code: "B140", weightLabel: "-67 Kg" },
      { code: "B141", weightLabel: "-75 Kg" },
      { code: "B142", weightLabel: "-84 Kg" },
      { code: "B143", weightLabel: "+84 Kg" },
    ])

    const masterExpertMale = STANDARD_CATEGORIES.find(
      (group) =>
        group.division === "master" &&
        group.level === "Expertos" &&
        group.gender === "Masculino",
    )
    expect(masterExpertMale?.kataCode).toBe("A66")
    expect(masterExpertMale?.kumite.map((entry) => entry.code)).toEqual([
      "B161",
      "B162",
      "B163",
    ])

    expect(PARA_KARATE_CATEGORIES).toHaveLength(8)
    expect(PARA_KARATE_CATEGORIES[0]).toMatchObject({
      classCode: "K21",
      masculineCode: "A67",
      feminineCode: "A68",
    })
    expect(PARA_KARATE_CATEGORIES[7]).toMatchObject({
      classCode: "K50",
      masculineCode: "A81",
      feminineCode: "A82",
    })

    expect(TEAM_CATEGORIES).toHaveLength(7)
    expect(TEAM_CATEGORIES[6]).toMatchObject({
      code: "E011",
      gender: "Mixto",
      modality: "Kumite por Equipos",
    })
  })

  it("filters by division, gender, level, and cross-division search", () => {
    const infantilDefault = filterCopaCategories({
      division: "infantil",
      gender: "Todos",
      level: "Todos",
      query: "",
    })
    expect(infantilDefault.isGlobalSearch).toBe(false)
    expect(infantilDefault.exhibition).toHaveLength(4)
    expect(infantilDefault.standard.length).toBeGreaterThan(0)
    expect(infantilDefault.paraKarate).toHaveLength(0)
    expect(infantilDefault.teams).toHaveLength(0)

    const searchB143 = filterCopaCategories({
      division: "infantil",
      gender: "Todos",
      level: "Todos",
      query: "B143",
    })
    expect(searchB143.isGlobalSearch).toBe(true)
    expect(searchB143.standard).toHaveLength(1)
    expect(searchB143.standard[0].division).toBe("senior")
    expect(searchB143.standard[0].kataCode).toBe("A58")

    const searchK23 = filterCopaCategories({
      division: "infantil",
      gender: "Todos",
      level: "Todos",
      query: "K23",
    })
    expect(searchK23.paraKarate).toHaveLength(1)
    expect(searchK23.paraKarate[0].classLabel).toBe("Autismo")

    const searchE011 = filterCopaCategories({
      division: "infantil",
      gender: "Todos",
      level: "Todos",
      query: "E011",
    })
    expect(searchE011.teams).toHaveLength(1)
    expect(searchE011.teams[0].code).toBe("E011")

    const search4Anos = filterCopaCategories({
      division: "senior",
      gender: "Todos",
      level: "Todos",
      query: "4 años",
    })
    expect(search4Anos.exhibition).toHaveLength(2)
  })
})
