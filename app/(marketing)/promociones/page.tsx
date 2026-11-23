import type { Metadata } from "next"

import { MarketingPromociones } from "@/components/marketing/promociones/promociones"

export const metadata: Metadata = {
  title: "Promociones | ENOEDA Dojo",
  description:
    "Promoción de ENOEDA Dojo: pagás un mes y el segundo va gratis. Disciplinas, sedes y horarios de Karate y Kickboxing en Quito.",
}

export default function PromocionesPage() {
  return <MarketingPromociones />
}
