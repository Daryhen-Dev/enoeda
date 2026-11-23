/**
 * Copy of the running promotion, verbatim from the dojo's own flyer
 * (`public/media/promociones/segundo-mes-gratis.jpg`). The flyer's JPEG is a
 * shareable download, never page content: every string here is plain text the
 * page can style with the site's own identity.
 */

export interface PromocionDiscipline {
  name: string
  /** Only the first line carries a sub-line on the flyer. */
  detail?: string
}

/** The headline is the offer's arithmetic: pay one month, the second is free. */
export const PROMOCION_HEADLINE = ["PAGÁS UN MES.", "EL SEGUNDO", "VA GRATIS."] as const

export const PROMOCION_SUPPORTING_LINE = "Entrena, aprende y crece con nosotros"

export const PROMOCION_HASHTAG = "#TEAMENOEDA"

export const PROMOCION_DISCIPLINES: Array<PromocionDiscipline> = [
  { name: "Karate Shotokan", detail: "Kihon, kata y kumite" },
  { name: "Cinturones y grados" },
  { name: "Defensa personal" },
  { name: "Condición física" },
  { name: "Concentración y disciplina" },
  { name: "Meditación y Zen" },
]
