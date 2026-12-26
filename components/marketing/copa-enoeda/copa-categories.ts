export type DivisionId =
  | "infantil"
  | "juvenil"
  | "senior"
  | "master"
  | "para-karate"
  | "equipos"

export type StandardDivisionId = "infantil" | "juvenil" | "senior" | "master"
export type CompetitorGender = "Femenino" | "Masculino" | "Mixto"
export type StandardGender = "Femenino" | "Masculino"
export type StandardLevel =
  | "Principiantes"
  | "Novatos"
  | "Avanzados"
  | "Expertos"

export interface DivisionMeta {
  id: DivisionId
  label: string
  shortLabel: string
  subtitle: string
}

export interface KumiteWeightEntry {
  code: string
  weightLabel: string
}

export interface StandardCategoryGroup {
  id: string
  division: StandardDivisionId
  ageGroup: string
  gender: StandardGender
  level: StandardLevel
  kataCode: string
  kumite: readonly KumiteWeightEntry[]
}

export interface ExhibitionCategoryEntry {
  id: string
  division: "infantil"
  ageGroup: "4 años" | "5 años"
  gender: StandardGender
  label: string
  kumiteCode: string
}

export interface ParaKarateEntry {
  id: string
  division: "para-karate"
  classCode: string
  classLabel: string
  masculineCode: string
  feminineCode: string
}

export interface TeamCategoryEntry {
  id: string
  division: "equipos"
  modality: "Kata Equipo" | "Kumite por Equipos"
  ageGroup: string
  gender: CompetitorGender
  level: string
  detail: string
  code: string
}

export const COPA_DIVISIONS: readonly DivisionMeta[] = [
  {
    id: "infantil",
    label: "Infantil (4–11)",
    shortLabel: "Infantil",
    subtitle: "Exhibición 4–5 años y divisiones de 6 a 11 años",
  },
  {
    id: "juvenil",
    label: "Juvenil (12–17)",
    shortLabel: "Juvenil",
    subtitle: "Divisiones de 12–13, 14–15 y 16–17 años",
  },
  {
    id: "senior",
    label: "Senior (18+)",
    shortLabel: "Senior",
    subtitle: "Mayores de 18 años en Kata y Kumite",
  },
  {
    id: "master",
    label: "Master (30+)",
    shortLabel: "Master",
    subtitle: "Veteranos mayores de 30 años",
  },
  {
    id: "para-karate",
    label: "Para Karate",
    shortLabel: "Para Karate",
    subtitle: "Ocho clases oficiales de Kata inclusivo",
  },
  {
    id: "equipos",
    label: "Equipos",
    shortLabel: "Equipos",
    subtitle: "Kata Equipo Expertos y Kumite Mixto 17+",
  },
] as const

export const STANDARD_LEVELS: readonly StandardLevel[] = [
  "Principiantes",
  "Novatos",
  "Avanzados",
  "Expertos",
] as const

export const EXHIBITION_CATEGORIES: readonly ExhibitionCategoryEntry[] = [
  {
    id: "exh-4-f",
    division: "infantil",
    ageGroup: "4 años",
    gender: "Femenino",
    label: "4 años · Niñas · Exhibición",
    kumiteCode: "E001",
  },
  {
    id: "exh-4-m",
    division: "infantil",
    ageGroup: "4 años",
    gender: "Masculino",
    label: "4 años · Niños · Exhibición",
    kumiteCode: "E002",
  },
  {
    id: "exh-5-f",
    division: "infantil",
    ageGroup: "5 años",
    gender: "Femenino",
    label: "5 años · Niñas · Exhibición",
    kumiteCode: "E003",
  },
  {
    id: "exh-5-m",
    division: "infantil",
    ageGroup: "5 años",
    gender: "Masculino",
    label: "5 años · Niños · Exhibición",
    kumiteCode: "E004",
  },
] as const

interface AgeBandSpec {
  division: StandardDivisionId
  ageGroup: string
  levels: readonly StandardLevel[]
  femaleWeights: readonly string[]
  maleWeights: readonly string[]
  expertFemaleWeights?: readonly string[]
  expertMaleWeights?: readonly string[]
}

const AGE_BAND_SPECS: readonly AgeBandSpec[] = [
  {
    division: "infantil",
    ageGroup: "6 años",
    levels: ["Principiantes", "Novatos"],
    femaleWeights: ["-19 Kg", "+19 Kg"],
    maleWeights: ["-20 Kg", "+20 Kg"],
  },
  {
    division: "infantil",
    ageGroup: "7 años",
    levels: ["Principiantes", "Novatos"],
    femaleWeights: ["-20 Kg", "+20 Kg"],
    maleWeights: ["-22 Kg", "+22 Kg"],
  },
  {
    division: "infantil",
    ageGroup: "8–9 años",
    levels: STANDARD_LEVELS,
    femaleWeights: ["-28 Kg", "+28 Kg"],
    maleWeights: ["-28 Kg", "-36 Kg", "+36 Kg"],
  },
  {
    division: "infantil",
    ageGroup: "10–11 años",
    levels: STANDARD_LEVELS,
    femaleWeights: ["-35 Kg", "+35 Kg"],
    maleWeights: ["-35 Kg", "-45 Kg", "+45 Kg"],
  },
  {
    division: "juvenil",
    ageGroup: "12–13 años",
    levels: STANDARD_LEVELS,
    femaleWeights: ["-42 Kg", "+42 Kg"],
    maleWeights: ["-45 Kg", "-55 Kg", "+55 Kg"],
  },
  {
    division: "juvenil",
    ageGroup: "14–15 años",
    levels: STANDARD_LEVELS,
    femaleWeights: ["-47 Kg", "+47 Kg"],
    maleWeights: ["-57 Kg", "-70 Kg", "+70 Kg"],
  },
  {
    division: "juvenil",
    ageGroup: "16–17 años",
    levels: STANDARD_LEVELS,
    femaleWeights: ["-53 Kg", "+53 Kg"],
    maleWeights: ["-61 Kg", "-76 Kg", "+76 Kg"],
  },
  {
    division: "senior",
    ageGroup: "Senior (18+)",
    levels: STANDARD_LEVELS,
    femaleWeights: ["-61 Kg", "+61 Kg"],
    maleWeights: ["-67 Kg", "-84 Kg", "+84 Kg"],
    expertFemaleWeights: ["-50 Kg", "-55 Kg", "-61 Kg", "-68 Kg", "+68 Kg"],
    expertMaleWeights: ["-60 Kg", "-67 Kg", "-75 Kg", "-84 Kg", "+84 Kg"],
  },
  {
    division: "master",
    ageGroup: "Master (30+)",
    levels: STANDARD_LEVELS,
    femaleWeights: ["-61 Kg", "+61 Kg"],
    maleWeights: ["-67 Kg", "-84 Kg", "+84 Kg"],
  },
] as const

function buildStandardCategories(): readonly StandardCategoryGroup[] {
  const groups: StandardCategoryGroup[] = []
  let nextKata = 3
  let nextKumite = 3

  for (const band of AGE_BAND_SPECS) {
    for (const level of band.levels) {
      const genders: readonly {
        gender: StandardGender
        weights: readonly string[]
      }[] = [
        {
          gender: "Femenino",
          weights:
            level === "Expertos" && band.expertFemaleWeights
              ? band.expertFemaleWeights
              : band.femaleWeights,
        },
        {
          gender: "Masculino",
          weights:
            level === "Expertos" && band.expertMaleWeights
              ? band.expertMaleWeights
              : band.maleWeights,
        },
      ]

      for (const { gender, weights } of genders) {
        const kataCode = `A${nextKata++}`
        const kumite: KumiteWeightEntry[] = weights.map((weightLabel) => ({
          code: `B${nextKumite++}`,
          weightLabel,
        }))

        groups.push({
          id: `${band.division}-${kataCode.toLowerCase()}`,
          division: band.division,
          ageGroup: band.ageGroup,
          gender,
          level,
          kataCode,
          kumite,
        })
      }
    }
  }

  return groups
}

export const STANDARD_CATEGORIES: readonly StandardCategoryGroup[] =
  buildStandardCategories()

export const PARA_KARATE_CATEGORIES: readonly ParaKarateEntry[] = [
  {
    id: "para-k21",
    division: "para-karate",
    classCode: "K21",
    classLabel: "Intelectual",
    masculineCode: "A67",
    feminineCode: "A68",
  },
  {
    id: "para-k22",
    division: "para-karate",
    classCode: "K22",
    classLabel: "Síndrome de Down",
    masculineCode: "A69",
    feminineCode: "A70",
  },
  {
    id: "para-k23",
    division: "para-karate",
    classCode: "K23",
    classLabel: "Autismo",
    masculineCode: "A71",
    feminineCode: "A72",
  },
  {
    id: "para-k11",
    division: "para-karate",
    classCode: "K11",
    classLabel: "Visual Moderado",
    masculineCode: "A73",
    feminineCode: "A74",
  },
  {
    id: "para-k12",
    division: "para-karate",
    classCode: "K12",
    classLabel: "Visual Severo",
    masculineCode: "A75",
    feminineCode: "A76",
  },
  {
    id: "para-k30",
    division: "para-karate",
    classCode: "K30",
    classLabel: "Sillas de Ruedas",
    masculineCode: "A77",
    feminineCode: "A78",
  },
  {
    id: "para-k40",
    division: "para-karate",
    classCode: "K40",
    classLabel: "Físico de Pie",
    masculineCode: "A79",
    feminineCode: "A80",
  },
  {
    id: "para-k50",
    division: "para-karate",
    classCode: "K50",
    classLabel: "Sordolímpicos",
    masculineCode: "A81",
    feminineCode: "A82",
  },
] as const

export const TEAM_CATEGORIES: readonly TeamCategoryEntry[] = [
  {
    id: "team-e005",
    division: "equipos",
    modality: "Kata Equipo",
    ageGroup: "10–11 años",
    gender: "Femenino",
    level: "Expertos",
    detail: "Kata Equipo Femenino 10–11 años Expertos",
    code: "E005",
  },
  {
    id: "team-e006",
    division: "equipos",
    modality: "Kata Equipo",
    ageGroup: "10–11 años",
    gender: "Masculino",
    level: "Expertos",
    detail: "Kata Equipo Masculino 10–11 años Expertos",
    code: "E006",
  },
  {
    id: "team-e007",
    division: "equipos",
    modality: "Kata Equipo",
    ageGroup: "12–13 años",
    gender: "Femenino",
    level: "Expertos",
    detail: "Kata Equipo Femenino 12–13 años Expertos",
    code: "E007",
  },
  {
    id: "team-e008",
    division: "equipos",
    modality: "Kata Equipo",
    ageGroup: "12–13 años",
    gender: "Masculino",
    level: "Expertos",
    detail: "Kata Equipo Masculino 12–13 años Expertos",
    code: "E008",
  },
  {
    id: "team-e009",
    division: "equipos",
    modality: "Kata Equipo",
    ageGroup: "14–15 años",
    gender: "Femenino",
    level: "Expertos",
    detail: "Kata Equipo Femenino 14–15 años Expertos",
    code: "E009",
  },
  {
    id: "team-e010",
    division: "equipos",
    modality: "Kata Equipo",
    ageGroup: "14–15 años",
    gender: "Masculino",
    level: "Expertos",
    detail: "Kata Equipo Masculino 14–15 años Expertos",
    code: "E010",
  },
  {
    id: "team-e011",
    division: "equipos",
    modality: "Kumite por Equipos",
    ageGroup: "17 años +",
    gender: "Mixto",
    level: "Abierto",
    detail: "Kumite por Equipos 17 años+ (2 mujeres, 3 hombres)",
    code: "E011",
  },
] as const

export interface CategoryFilterInput {
  division: DivisionId
  gender: "Todos" | StandardGender
  level: "Todos" | StandardLevel
  query: string
}

export interface FilteredCategoryResult {
  isGlobalSearch: boolean
  exhibition: readonly ExhibitionCategoryEntry[]
  standard: readonly StandardCategoryGroup[]
  paraKarate: readonly ParaKarateEntry[]
  teams: readonly TeamCategoryEntry[]
  totalGroups: number
  totalCodes: number
}

function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
}

function matchesQuery(haystack: string, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true
  const normalizedHaystack = normalizeSearch(haystack)
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean)
  return tokens.every((token) => {
    if (/^\d+$/.test(token)) {
      return new RegExp(`(?<![a-z0-9])${token}(?!\\d)`).test(normalizedHaystack)
    }
    return normalizedHaystack.includes(token)
  })
}

export function filterCopaCategories(
  input: CategoryFilterInput,
): FilteredCategoryResult {
  const normalizedQuery = normalizeSearch(input.query)
  const isGlobalSearch = normalizedQuery.length > 0

  const exhibition = EXHIBITION_CATEGORIES.filter((entry) => {
    if (!isGlobalSearch && input.division !== "infantil") return false
    if (input.gender !== "Todos" && entry.gender !== input.gender) return false
    if (input.level !== "Todos") return false
    return matchesQuery(
      `${entry.ageGroup} ${entry.gender} ${entry.label} ${entry.kumiteCode} infantil exhibicion kumite`,
      normalizedQuery,
    )
  })

  const standard = STANDARD_CATEGORIES.filter((group) => {
    if (!isGlobalSearch && group.division !== input.division) return false
    if (input.gender !== "Todos" && group.gender !== input.gender) return false
    if (input.level !== "Todos" && group.level !== input.level) return false
    const weightsText = group.kumite
      .map((entry) => `${entry.weightLabel} ${entry.code}`)
      .join(" ")
    return matchesQuery(
      `${group.division} ${group.ageGroup} ${group.gender} ${group.level} ${group.kataCode} ${weightsText} kata kumite`,
      normalizedQuery,
    )
  })

  const paraKarate = PARA_KARATE_CATEGORIES.filter((entry) => {
    if (!isGlobalSearch && input.division !== "para-karate") return false
    if (input.level !== "Todos") return false
    return matchesQuery(
      `para karate kata ${entry.classCode} ${entry.classLabel} ${entry.masculineCode} ${entry.feminineCode} masculino femenino`,
      normalizedQuery,
    )
  })

  const teams = TEAM_CATEGORIES.filter((entry) => {
    if (!isGlobalSearch && input.division !== "equipos") return false
    if (
      input.gender !== "Todos" &&
      entry.gender !== "Mixto" &&
      entry.gender !== input.gender
    ) {
      return false
    }
    if (input.level !== "Todos" && entry.level !== input.level) return false
    return matchesQuery(
      `equipos ${entry.modality} ${entry.ageGroup} ${entry.gender} ${entry.level} ${entry.detail} ${entry.code}`,
      normalizedQuery,
    )
  })

  const totalGroups =
    exhibition.length + standard.length + paraKarate.length + teams.length

  const totalCodes =
    exhibition.length +
    standard.reduce((sum, group) => sum + 1 + group.kumite.length, 0) +
    paraKarate.length * 2 +
    teams.length

  return {
    isGlobalSearch,
    exhibition,
    standard,
    paraKarate,
    teams,
    totalGroups,
    totalCodes,
  }
}

export function getAllCategoryCodes(): string[] {
  const codes: string[] = []
  for (const entry of EXHIBITION_CATEGORIES) {
    codes.push(entry.kumiteCode)
  }
  for (const group of STANDARD_CATEGORIES) {
    codes.push(group.kataCode)
    for (const kumiteEntry of group.kumite) {
      codes.push(kumiteEntry.code)
    }
  }
  for (const entry of PARA_KARATE_CATEGORIES) {
    codes.push(entry.masculineCode, entry.feminineCode)
  }
  for (const entry of TEAM_CATEGORIES) {
    codes.push(entry.code)
  }
  return codes
}
