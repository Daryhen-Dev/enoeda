import type { Metadata } from "next"

import { MarketingDojoStories } from "@/components/marketing/home/sections/dojo-stories"
import { MarketingHero } from "@/components/marketing/home/sections/hero"
import { MarketingHistory } from "@/components/marketing/home/sections/history"
import { MarketingLocations } from "@/components/marketing/home/sections/locations"
import { MarketingMasters } from "@/components/marketing/home/sections/masters"
import { MarketingPaths } from "@/components/marketing/home/sections/paths"
import { MarketingPromo } from "@/components/marketing/home/sections/promo"

export const metadata: Metadata = {
  title: "ENOEDA Dojo | Karate y Kickboxing",
  description:
    "Conoce ENOEDA Dojo, un espacio para practicar Karate y Kickboxing con técnica, constancia e intención.",
}

export default function Home() {
  return (
    <main>
      <MarketingHero />
      <MarketingPaths />
      <MarketingPromo />
      <MarketingDojoStories />
      <MarketingHistory />
      <MarketingMasters />
      <MarketingLocations />
    </main>
  )
}
