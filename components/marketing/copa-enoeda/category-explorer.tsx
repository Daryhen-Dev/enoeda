"use client"

import { Download, Search, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { MARKETING_COPA_CATEGORIES_PDF_PATH } from "@/components/marketing/shared/contact"

import copaStyles from "./copa-enoeda.module.css"

import {
  COPA_DIVISIONS,
  STANDARD_LEVELS,
  filterCopaCategories,
  type DivisionId,
  type ExhibitionCategoryEntry,
  type FilteredCategoryResult,
  type ParaKarateEntry,
  type StandardCategoryGroup,
  type StandardGender,
  type StandardLevel,
  type TeamCategoryEntry,
} from "./copa-categories"

const GENDER_OPTIONS: readonly ("Todos" | StandardGender)[] = [
  "Todos",
  "Femenino",
  "Masculino",
]

const LEVEL_OPTIONS: readonly ("Todos" | StandardLevel)[] = [
  "Todos",
  ...STANDARD_LEVELS,
]

const STANDARD_DIVISION_SET = new Set<DivisionId>([
  "infantil",
  "juvenil",
  "senior",
  "master",
])

const DIVISION_LABELS: Record<DivisionId, string> = {
  infantil: "Infantil",
  juvenil: "Juvenil",
  senior: "Senior",
  master: "Master",
  "para-karate": "Para Karate",
  equipos: "Equipos",
}

const PREVIEW_MAX_ROWS = 4

interface CategoryPreviewSlice {
  exhibition: readonly ExhibitionCategoryEntry[]
  standard: readonly StandardCategoryGroup[]
  paraKarate: readonly ParaKarateEntry[]
  teams: readonly TeamCategoryEntry[]
  shownGroups: number
  totalGroups: number
}

function pickByPredicates<T>(
  items: readonly T[],
  predicates: readonly ((item: T) => boolean)[],
  maxCount: number,
): T[] {
  const picked: T[] = []
  const seen = new Set<T>()

  for (const predicate of predicates) {
    if (picked.length >= maxCount) break
    const match = items.find((item) => !seen.has(item) && predicate(item))
    if (match) {
      picked.push(match)
      seen.add(match)
    }
  }

  for (const item of items) {
    if (picked.length >= maxCount) break
    if (!seen.has(item)) {
      picked.push(item)
      seen.add(item)
    }
  }

  return picked
}

function selectPreview(
  result: FilteredCategoryResult,
  division: DivisionId,
  hasNonSearchFilters: boolean,
): CategoryPreviewSlice {
  if (result.isGlobalSearch) {
    return {
      exhibition: result.exhibition,
      standard: result.standard,
      paraKarate: result.paraKarate,
      teams: result.teams,
      shownGroups: result.totalGroups,
      totalGroups: result.totalGroups,
    }
  }

  if (hasNonSearchFilters) {
    const exhibition = result.exhibition.slice(0, 2)
    const remaining = Math.max(0, PREVIEW_MAX_ROWS - exhibition.length)
    const standard = result.standard.slice(0, remaining)
    const paraKarate = result.paraKarate.slice(0, PREVIEW_MAX_ROWS)
    const teams = result.teams.slice(0, PREVIEW_MAX_ROWS)
    const shownGroups =
      exhibition.length + standard.length + paraKarate.length + teams.length

    return {
      exhibition,
      standard,
      paraKarate,
      teams,
      shownGroups,
      totalGroups: result.totalGroups,
    }
  }

  if (division === "infantil") {
    const exhibition = result.exhibition.slice(0, 2)
    const standard = pickByPredicates(
      result.standard,
      [
        (group) => group.ageGroup === "6 años",
        (group) => group.ageGroup === "8–9 años" && group.gender === "Masculino",
        (group) => group.ageGroup === "10–11 años" && group.level === "Expertos",
      ],
      3,
    )
    return {
      exhibition,
      standard,
      paraKarate: [],
      teams: [],
      shownGroups: exhibition.length + standard.length,
      totalGroups: result.totalGroups,
    }
  }

  if (division === "juvenil") {
    const standard = pickByPredicates(
      result.standard,
      [
        (group) => group.ageGroup === "12–13 años",
        (group) => group.ageGroup === "14–15 años" && group.gender === "Masculino",
        (group) =>
          group.ageGroup === "16–17 años" && group.level === "Principiantes",
        (group) =>
          group.ageGroup === "16–17 años" &&
          group.level === "Expertos" &&
          group.gender === "Masculino",
      ],
      PREVIEW_MAX_ROWS,
    )
    return {
      exhibition: [],
      standard,
      paraKarate: [],
      teams: [],
      shownGroups: standard.length,
      totalGroups: result.totalGroups,
    }
  }

  if (division === "senior" || division === "master") {
    const standard = pickByPredicates(
      result.standard,
      [
        (group) =>
          group.level === "Principiantes" && group.gender === "Femenino",
        (group) =>
          group.level === "Principiantes" && group.gender === "Masculino",
        (group) => group.level === "Expertos" && group.gender === "Femenino",
        (group) => group.level === "Expertos" && group.gender === "Masculino",
      ],
      PREVIEW_MAX_ROWS,
    )
    return {
      exhibition: [],
      standard,
      paraKarate: [],
      teams: [],
      shownGroups: standard.length,
      totalGroups: result.totalGroups,
    }
  }

  if (division === "para-karate") {
    const paraKarate = result.paraKarate.slice(0, PREVIEW_MAX_ROWS)
    return {
      exhibition: [],
      standard: [],
      paraKarate,
      teams: [],
      shownGroups: paraKarate.length,
      totalGroups: result.totalGroups,
    }
  }

  const teams = pickByPredicates(
    result.teams,
    [
      (entry) => entry.code === "E005",
      (entry) => entry.code === "E006",
      (entry) => entry.code === "E009",
      (entry) => entry.code === "E011",
    ],
    PREVIEW_MAX_ROWS,
  )
  return {
    exhibition: [],
    standard: [],
    paraKarate: [],
    teams,
    shownGroups: teams.length,
    totalGroups: result.totalGroups,
  }
}

function getFilterButtonClasses(isActive: boolean): string {
  if (isActive) {
    return "inline-flex min-h-10 items-center border-2 border-marketing-foreground bg-marketing-foreground px-3 py-1.5 font-marketing-body text-xs font-bold uppercase tracking-[0.1em] text-marketing-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-marketing-menu-border motion-reduce:transition-none"
  }

  return "inline-flex min-h-10 items-center border-2 border-marketing-section-border/45 bg-transparent px-3 py-1.5 font-marketing-body text-xs font-bold uppercase tracking-[0.1em] text-marketing-menu-foreground transition-colors hover:border-marketing-foreground hover:text-marketing-foreground focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-marketing-menu-border motion-reduce:transition-none"
}

export function CopaCategoryExplorer() {
  const [activeDivision, setActiveDivision] = useState<DivisionId>("infantil")
  const [gender, setGender] = useState<"Todos" | StandardGender>("Todos")
  const [level, setLevel] = useState<"Todos" | StandardLevel>("Todos")
  const [query, setQuery] = useState("")
  const [indicator, setIndicator] = useState<{
    left: number
    scaleX: number
    visible: boolean
  }>({ left: 0, scaleX: 0, visible: false })

  const tablistRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Partial<Record<DivisionId, HTMLButtonElement | null>>>(
    {},
  )

  const result = filterCopaCategories({
    division: activeDivision,
    gender,
    level,
    query,
  })

  const hasNonSearchFilters = gender !== "Todos" || level !== "Todos"
  const preview = selectPreview(result, activeDivision, hasNonSearchFilters)

  useEffect(() => {
    const updateIndicator = () => {
      const track = tablistRef.current
      const activeButton = tabRefs.current[activeDivision]
      if (!track || !activeButton || result.isGlobalSearch) {
        setIndicator((prev) => (prev.visible ? { ...prev, visible: false } : prev))
        return
      }
      const trackWidth = track.clientWidth
      if (trackWidth <= 0) return
      setIndicator({
        left: activeButton.offsetLeft,
        scaleX: activeButton.offsetWidth / trackWidth,
        visible: true,
      })
    }

    updateIndicator()
    window.addEventListener("resize", updateIndicator)
    return () => window.removeEventListener("resize", updateIndicator)
  }, [activeDivision, result.isGlobalSearch])

  const panelTransitionKey = `${activeDivision}-${gender}-${level}-${result.isGlobalSearch ? "search" : "tab"}`

  const activeDivisionMeta =
    COPA_DIVISIONS.find((division) => division.id === activeDivision) ??
    COPA_DIVISIONS[0]

  const isStandardDivision = STANDARD_DIVISION_SET.has(activeDivision)
  const showGenderFilter =
    result.isGlobalSearch ||
    isStandardDivision ||
    activeDivision === "equipos"
  const showLevelFilter = result.isGlobalSearch || isStandardDivision

  const hasActiveFilters = hasNonSearchFilters || query.trim().length > 0

  function handleSelectDivision(nextDivision: DivisionId) {
    setActiveDivision(nextDivision)
    if (!STANDARD_DIVISION_SET.has(nextDivision)) {
      setLevel("Todos")
    }
    if (nextDivision === "para-karate") {
      setGender("Todos")
    }
  }

  function handleResetFilters() {
    setGender("Todos")
    setLevel("Todos")
    setQuery("")
  }

  return (
    <div className="mt-10">
      <div
        aria-label="Divisiones de la III Copa Keinosuke Enoeda"
        className={`${copaStyles.tabListTrack} flex flex-wrap gap-2 border-b-2 border-marketing-foreground pb-4`}
        ref={tablistRef}
        role="tablist"
      >
        {COPA_DIVISIONS.map((division) => {
          const isSelected =
            !result.isGlobalSearch && activeDivision === division.id
          return (
            <button
              aria-controls="copa-categories-panel"
              aria-selected={isSelected}
              className={
                isSelected
                  ? "inline-flex min-h-11 items-center border-2 border-marketing-foreground bg-marketing-foreground px-4 py-2 font-marketing-display text-xl tracking-[0.04em] text-marketing-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-border"
                  : "inline-flex min-h-11 items-center border-2 border-marketing-section-border/45 bg-marketing-muted/40 px-4 py-2 font-marketing-display text-xl tracking-[0.04em] text-marketing-foreground transition-colors hover:border-marketing-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-border"
              }
              id={`tab-${division.id}`}
              key={division.id}
              onClick={() => handleSelectDivision(division.id)}
              ref={(node) => {
                tabRefs.current[division.id] = node
              }}
              role="tab"
              type="button"
            >
              {division.label}
            </button>
          )
        })}
        <span
          aria-hidden="true"
          className={copaStyles.tabIndicator}
          style={{
            opacity: indicator.visible ? 1 : 0,
            transform: `translateX(${indicator.left}px) scaleX(${indicator.scaleX})`,
          }}
        />
      </div>

      <div className="mt-6 grid gap-5 border-b-2 border-marketing-section-border/40 pb-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <label
            className="block font-marketing-body text-xs font-bold uppercase tracking-[0.14em] text-marketing-menu-border"
            htmlFor="copa-category-search"
          >
            Buscar por código, edad, peso o clase
          </label>
          <div className="relative mt-2">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-marketing-menu-foreground"
            />
            <input
              aria-label="Buscar categoría por código, edad o peso"
              className="min-h-11 w-full border-2 border-marketing-section-border/60 bg-marketing-muted/50 py-2 pr-10 pl-10 font-marketing-body text-sm font-bold text-marketing-foreground placeholder:font-normal placeholder:text-marketing-menu-foreground/75 focus-visible:border-marketing-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marketing-menu-border"
              id="copa-category-search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ej: B143, A12, K23, E011, 10-11, -61 Kg"
              type="search"
              value={query}
            />
            {query ? (
              <button
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center text-marketing-menu-foreground hover:text-marketing-foreground focus-visible:outline-2 focus-visible:outline-marketing-menu-border"
                onClick={() => setQuery("")}
                type="button"
              >
                <X aria-hidden="true" className="size-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-6 lg:col-span-7 lg:justify-end">
          {showGenderFilter ? (
            <fieldset className="min-w-0">
              <legend className="font-marketing-body text-xs font-bold uppercase tracking-[0.14em] text-marketing-menu-border">
                Rama
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {GENDER_OPTIONS.map((option) => (
                  <button
                    aria-pressed={gender === option}
                    className={getFilterButtonClasses(gender === option)}
                    key={option}
                    onClick={() => setGender(option)}
                    type="button"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          {showLevelFilter ? (
            <fieldset className="min-w-0">
              <legend className="font-marketing-body text-xs font-bold uppercase tracking-[0.14em] text-marketing-menu-border">
                Nivel
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {LEVEL_OPTIONS.map((option) => (
                  <button
                    aria-pressed={level === option}
                    className={getFilterButtonClasses(level === option)}
                    key={option}
                    onClick={() => setLevel(option)}
                    type="button"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}
        </div>
      </div>

      <div
        aria-labelledby={`tab-${activeDivision}`}
        className="mt-6"
        id="copa-categories-panel"
        role="tabpanel"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4">
          <p className="font-marketing-body text-sm font-bold uppercase tracking-[0.08em] text-marketing-menu-foreground">
            {result.isGlobalSearch
              ? `Búsqueda en todas las divisiones: "${query.trim()}"`
              : `${activeDivisionMeta.label} · ${activeDivisionMeta.subtitle}`}
          </p>
          <p className="font-marketing-body text-sm font-bold uppercase tracking-[0.08em] text-marketing-foreground tabular-nums">
            {preview.shownGroups < preview.totalGroups
              ? `Mostrando ${preview.shownGroups} de ${preview.totalGroups} categorías · ${result.totalCodes} códigos en el PDF`
              : `${result.totalGroups} ${result.totalGroups === 1 ? "categoría" : "categorías"} · ${result.totalCodes} ${result.totalCodes === 1 ? "código" : "códigos"}`}
          </p>
        </div>

        {result.totalGroups === 0 ? (
          <div className="border-2 border-marketing-section-border/50 bg-marketing-muted/40 px-6 py-10 text-left">
            <p className="font-marketing-display text-3xl tracking-[0.02em] text-marketing-foreground">
              NO HAY CATEGORÍAS CON ESOS FILTROS.
            </p>
            <p className="mt-2 max-w-lg font-marketing-body text-sm leading-6 text-marketing-menu-foreground">
              Prueba limpiando la búsqueda o volviendo a ver todas las ramas y
              niveles de la división.
            </p>
            {hasActiveFilters ? (
              <button
                className="mt-5 inline-flex min-h-11 items-center border-2 border-marketing-foreground bg-marketing-foreground px-4 py-2 font-marketing-body text-xs font-bold uppercase tracking-[0.12em] text-marketing-surface hover:bg-marketing-menu-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-border"
                onClick={handleResetFilters}
                type="button"
              >
                Limpiar filtros
              </button>
            ) : null}
          </div>
        ) : (
          <div className="grid gap-8" key={panelTransitionKey}>
            {preview.exhibition.length > 0 ? (
              <div>
                <h3 className="font-marketing-display text-2xl tracking-[0.03em] text-marketing-foreground">
                  EXHIBICIÓN 4–5 AÑOS (SOLO KUMITE)
                </h3>
                <ul className="mt-3 grid border-t-2 border-marketing-foreground p-0 list-none">
                  {preview.exhibition.map((entry, index) => (
                    <li
                      className={`${copaStyles.explorerRowEnter} flex flex-wrap items-center justify-between gap-3 border-b border-marketing-section-border/35 py-3.5`}
                      key={entry.id}
                      style={{ animationDelay: `${Math.min(index, 4) * 28}ms` }}
                    >
                      <span className="font-marketing-body text-base font-bold text-marketing-foreground">
                        {entry.label}
                      </span>
                      <span className="inline-flex items-center border-2 border-marketing-section-border/60 bg-marketing-muted px-3 py-1 font-marketing-body text-xs font-bold uppercase tracking-[0.1em] text-marketing-foreground tabular-nums">
                        Kumite · {entry.kumiteCode}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {preview.standard.length > 0 ? (
              <div>
                <div className="hidden grid-cols-12 gap-4 border-b-2 border-marketing-foreground pb-2 font-marketing-body text-xs font-bold uppercase tracking-[0.14em] text-marketing-menu-border md:grid">
                  <span className="col-span-4">División / Rama / Nivel</span>
                  <span className="col-span-2">Kata</span>
                  <span className="col-span-6">Kumite por peso</span>
                </div>
                <ul className="grid border-t-2 border-marketing-foreground p-0 list-none md:border-t-0">
                  {preview.standard.map((group, index) => (
                    <li
                      className={`${copaStyles.explorerRowEnter} grid gap-3 border-b border-marketing-section-border/35 py-4 md:grid-cols-12 md:items-center md:gap-4`}
                      key={group.id}
                      style={{ animationDelay: `${Math.min(index, 4) * 28}ms` }}
                    >
                      <div className="md:col-span-4">
                        <p className="font-marketing-body text-base font-bold text-marketing-foreground">
                          {group.ageGroup} · {group.gender}
                        </p>
                        <p className="mt-0.5 font-marketing-body text-xs font-bold uppercase tracking-[0.12em] text-marketing-menu-foreground">
                          {result.isGlobalSearch
                            ? `${DIVISION_LABELS[group.division]} · ${group.level}`
                            : group.level}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 md:col-span-2">
                        <span className="font-marketing-body text-xs font-bold uppercase tracking-[0.1em] text-marketing-menu-border md:hidden">
                          Kata:
                        </span>
                        <span className="inline-flex items-center border-2 border-marketing-deep-accent bg-marketing-deep-accent px-2.5 py-1 font-marketing-body text-xs font-bold uppercase tracking-[0.08em] text-marketing-foreground tabular-nums">
                          {group.kataCode}
                        </span>
                      </div>

                      <div className="md:col-span-6">
                        <span className="mb-1.5 block font-marketing-body text-xs font-bold uppercase tracking-[0.1em] text-marketing-menu-border md:hidden">
                          Kumite:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {group.kumite.map((entry) => (
                            <span
                              className="inline-flex items-center gap-1.5 border border-marketing-section-border/55 bg-marketing-muted/80 px-2.5 py-1 font-marketing-body text-xs font-bold text-marketing-foreground tabular-nums"
                              key={entry.code}
                            >
                              <span className="text-marketing-menu-foreground">
                                {entry.weightLabel}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{entry.code}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {preview.paraKarate.length > 0 ? (
              <div>
                <h3 className="font-marketing-display text-2xl tracking-[0.03em] text-marketing-foreground">
                  PARA KARATE (KATA)
                </h3>
                <ul className="mt-3 grid border-t-2 border-marketing-foreground p-0 list-none">
                  {preview.paraKarate.map((entry, index) => (
                    <li
                      className={`${copaStyles.explorerRowEnter} grid gap-3 border-b border-marketing-section-border/35 py-4 sm:grid-cols-12 sm:items-center`}
                      key={entry.id}
                      style={{ animationDelay: `${Math.min(index, 4) * 28}ms` }}
                    >
                      <div className="sm:col-span-6">
                        <p className="font-marketing-body text-base font-bold text-marketing-foreground tabular-nums">
                          {entry.classCode} · {entry.classLabel}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 sm:col-span-6 sm:justify-end">
                        <span className="inline-flex items-center gap-1.5 border-2 border-marketing-deep-accent bg-marketing-deep-accent px-2.5 py-1 font-marketing-body text-xs font-bold uppercase tracking-[0.08em] text-marketing-foreground tabular-nums">
                          Masculino · {entry.masculineCode}
                        </span>
                        <span className="inline-flex items-center gap-1.5 border-2 border-marketing-section-border/60 bg-marketing-muted px-2.5 py-1 font-marketing-body text-xs font-bold uppercase tracking-[0.08em] text-marketing-foreground tabular-nums">
                          Femenino · {entry.feminineCode}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {preview.teams.length > 0 ? (
              <div>
                <h3 className="font-marketing-display text-2xl tracking-[0.03em] text-marketing-foreground">
                  EQUIPOS
                </h3>
                <ul className="mt-3 grid border-t-2 border-marketing-foreground p-0 list-none">
                  {preview.teams.map((entry, index) => (
                    <li
                      className={`${copaStyles.explorerRowEnter} flex flex-wrap items-center justify-between gap-3 border-b border-marketing-section-border/35 py-4`}
                      key={entry.id}
                      style={{ animationDelay: `${Math.min(index, 4) * 28}ms` }}
                    >
                      <div>
                        <p className="font-marketing-body text-base font-bold text-marketing-foreground">
                          {entry.detail}
                        </p>
                        <p className="mt-0.5 font-marketing-body text-xs font-bold uppercase tracking-[0.12em] text-marketing-menu-foreground">
                          {entry.modality} · {entry.ageGroup} · {entry.level}
                        </p>
                      </div>
                      <span className="inline-flex items-center border-2 border-marketing-deep-accent bg-marketing-deep-accent px-3 py-1 font-marketing-body text-xs font-bold uppercase tracking-[0.08em] text-marketing-foreground tabular-nums">
                        {entry.code}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t-2 border-marketing-foreground pt-6">
        <p className="max-w-xl font-marketing-body text-sm leading-6 text-marketing-menu-foreground">
          Catálogo completo: 252 códigos oficiales de Kata, Kumite, Para Karate
          y Equipos en el PDF descargable.
        </p>
        <a
          className="inline-flex min-h-11 items-center gap-2.5 border-2 border-marketing-foreground bg-marketing-foreground px-5 py-3 font-marketing-display text-xl tracking-[0.04em] text-marketing-surface transition-colors hover:bg-marketing-menu-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-marketing-menu-border motion-reduce:transition-none"
          download
          href={MARKETING_COPA_CATEGORIES_PDF_PATH}
        >
          <Download aria-hidden="true" className="size-4 shrink-0" />
          <span>DESCARGAR PDF COMPLETO (252 CÓDIGOS)</span>
        </a>
      </div>
    </div>
  )
}
