import type { Metadata } from "next"

import { MarketingCopaEnoeda } from "@/components/marketing/copa-enoeda/copa-enoeda"

const COPA_TITLE = "III Copa Keinosuke Enoeda | ENOEDA Dojo"
const COPA_DESCRIPTION =
  "Torneo abierto de Karate-Do organizado por ENOEDA Dojo en Quito. Explora las 252 categorías oficiales de Kata, Kumite, Para Karate y Equipos."
const COPA_OG_IMAGE = {
  url: "/media/og-enoeda-logo.jpg",
  width: 1200,
  height: 630,
  alt: "III Copa Keinosuke Enoeda — ENOEDA Dojo",
} as const

export const metadata: Metadata = {
  title: COPA_TITLE,
  description: COPA_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "es_EC",
    siteName: "ENOEDA Dojo",
    url: "/copa-enoeda",
    title: COPA_TITLE,
    description: COPA_DESCRIPTION,
    images: [COPA_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: COPA_TITLE,
    description: COPA_DESCRIPTION,
    images: [COPA_OG_IMAGE.url],
  },
}

export default function CopaEnoedaPage() {
  return <MarketingCopaEnoeda />
}
