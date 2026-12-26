import type { Metadata } from "next"

import { MarketingCopaEnoeda } from "@/components/marketing/copa-enoeda/copa-enoeda"

export const metadata: Metadata = {
  title: "III Copa Keinosuke Enoeda | ENOEDA Dojo",
  description:
    "Torneo abierto de Karate-Do organizado por ENOEDA Dojo en Quito. Explora las 252 categorías oficiales de Kata, Kumite, Para Karate y Equipos.",
}

export default function CopaEnoedaPage() {
  return <MarketingCopaEnoeda />
}
