import campeonesTrofeosImage from "@/assets/copa-enoeda/campeones-trofeos.jpg"
import delegacionImage from "@/assets/copa-enoeda/delegacion.jpg"
import heroKataImage from "@/assets/copa-enoeda/hero-kata.jpg"
import kumiteInfantilImage from "@/assets/copa-enoeda/kumite-infantil.jpg"
import kumiteSeniorImage from "@/assets/copa-enoeda/kumite-senior.jpg"
import seizaTatamiImage from "@/assets/copa-enoeda/seiza-tatami.jpg"

export interface CopaFact {
  label: string
  value: string
}

export interface CopaModalitySummary {
  name: string
  detail: string
}

export interface CopaScheduleStage {
  title: string
  time: string
  detail: string
}

export const COPA_EVENT = {
  title: "III Copa Keinosuke Enoeda",
  headlineLines: ["III COPA", "KEINOSUKE", "ENOEDA."] as const,
  lead: "Torneo abierto de Karate-Do organizado por ENOEDA Dojo. Kata, Kumite, Para Karate y Equipos desde los 4 años hasta Master 30+.",
  institutionalLine:
    "Organiza ENOEDA Dojo · Club formativo especializado de Karate y Kickboxing · Acuerdo Ministerial 143 · Filial AFEK 035",
  registrationPhase: "coming_soon" as const,
  facts: [
    { label: "Fecha", value: "Por confirmar" },
    { label: "Sede", value: "Coliseo por confirmar · Quito" },
    { label: "Modalidades", value: "Kata · Kumite · Equipos · Para Karate" },
    { label: "Inscripciones", value: "Próximamente · Consultas abiertas" },
  ] satisfies readonly CopaFact[],
  modalities: [
    {
      name: "Kata Individual",
      detail: "Infantil, Juvenil, Senior y Master · Códigos A3 a A66",
    },
    {
      name: "Kumite Individual",
      detail:
        "Exhibición 4–5 años (E001–E004) y divisiones por peso · Códigos B3 a B163",
    },
    {
      name: "Para Karate (Kata)",
      detail:
        "Ocho clases oficiales (K11 a K50), Masculino y Femenino · Códigos A67 a A82",
    },
    {
      name: "Competencia por Equipos",
      detail:
        "Kata Equipo 10–15 años Expertos (E005–E010) y Kumite Mixto 17+ (E011)",
    },
  ] satisfies readonly CopaModalitySummary[],
  logistics: {
    venue: {
      heading: "SEDE Y COLISEO",
      status: "Por confirmar",
      detail:
        "El coliseo sede en Quito, la dirección exacta y el enlace de ubicación se publicarán en esta sección apenas quede confirmado.",
    },
    schedule: [
      {
        title: "Acreditación y pesaje",
        time: "Horario por confirmar",
        detail:
          "Registro de delegaciones, verificación de códigos y control de peso para divisiones de Kumite.",
      },
      {
        title: "Apertura y categorías Infantil",
        time: "Horario por confirmar",
        detail:
          "Saludo inaugural, Exhibición 4–5 años y bloques de Infantil de 6 a 11 años.",
      },
      {
        title: "Juvenil, Senior, Master y Para Karate",
        time: "Horario por confirmar",
        detail:
          "Rondas eliminatorias y finales de Kata, Kumite y las ocho clases de Para Karate.",
      },
      {
        title: "Equipos y premiación",
        time: "Horario por confirmar",
        detail:
          "Kata por Equipos 10–15 Expertos, Kumite Mixto 17+ y ceremonia final de premiación.",
      },
    ] satisfies readonly CopaScheduleStage[],
    rules: {
      heading: "REGLAMENTO Y BASES",
      status: "Por confirmar",
      items: [
        "Equivalencia oficial de cinturones por nivel (Principiantes, Novatos, Avanzados y Expertos).",
        "Protecciones obligatorias para Kumite y criterios de pesaje por categoría.",
        "Costos de inscripción, fechas de cierre y descarga de la convocatoria oficial.",
      ] as const,
    },
  },
} as const

export const COPA_HERO_IMAGE = {
  alt: "Cinturones negros de ENOEDA Dojo ejecutando kata sincronizado en tatami rojo y azul",
  image: heroKataImage,
  sizes: "(min-width: 1024px) 42vw, 100vw",
} as const

export const COPA_GALLERY = [
  {
    alt: "Dos competidores infantiles de karate en combate de kumite con guantes azules y rojos bajo la bandera de Ecuador",
    image: kumiteInfantilImage,
    sizes: "(min-width: 1024px) 42vw, 100vw",
    slot: "a",
  },
  {
    alt: "Cuatro competidores infantiles de ENOEDA Dojo sosteniendo sus trofeos sobre el tatami",
    image: campeonesTrofeosImage,
    sizes: "(min-width: 1024px) 24vw, 90vw",
    slot: "b",
  },
  {
    alt: "Dos cinturones negros en intercambio de kumite con guantes rojos frente al Dojo Kun",
    image: kumiteSeniorImage,
    sizes: "(min-width: 1024px) 42vw, 100vw",
    slot: "c",
  },
  {
    alt: "Alumnos infantiles y cinturones negros formados en seiza sobre el tatami antes de iniciar la jornada",
    image: seizaTatamiImage,
    sizes: "(min-width: 1024px) 32vw, 100vw",
    slot: "d",
  },
  {
    alt: "Delegación completa de ENOEDA Dojo formada sobre el tatami con medallas y trofeos",
    image: delegacionImage,
    sizes: "(min-width: 1024px) 60vw, 100vw",
    slot: "e",
  },
] as const
