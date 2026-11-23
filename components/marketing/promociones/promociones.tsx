import Link from "next/link"

import styles from "@/components/marketing/marketing.module.css"
import {
  MARKETING_PROMOCION_FLYER_PATH,
  MARKETING_WHATSAPP_PROMOCIONES_URL,
} from "@/components/marketing/shared/contact"

import promocionesStyles from "./promociones.module.css"
import {
  PROMOCION_DISCIPLINES,
  PROMOCION_HASHTAG,
  PROMOCION_HEADLINE,
  PROMOCION_SUPPORTING_LINE,
} from "./promociones-content"

const PRIMARY_ACTION_CLASSES = `${styles.hardShadow} inline-flex min-h-11 items-center border-2 border-marketing-surface bg-marketing-accent px-6 py-4 font-marketing-display text-2xl tracking-[0.04em] text-marketing-foreground transition-transform hover:-translate-x-1 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-marketing-foreground motion-reduce:transition-none motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0`

const HERO_HEADLINE_CLASSES =
  "font-marketing-display text-[clamp(4.5rem,12vw,10rem)] leading-[0.78] tracking-[-0.025em] text-marketing-foreground"

const SECTION_TITLE_CLASSES =
  "font-marketing-display text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.85] tracking-[-0.02em] text-marketing-foreground"

const BODY_TEXT_CLASSES =
  "font-marketing-body text-sm leading-5 text-marketing-foreground sm:text-base sm:leading-6"

export function MarketingPromociones() {
  return (
    <main>
      {/* First viewport: the mechanics of the offer, its action and the flyer.
          No kicker above the headline — the headline is the message. */}
      <section
        aria-labelledby="promociones-hero-heading"
        className="relative overflow-hidden border-b-2 border-marketing-section-border bg-marketing-surface px-5 pb-16 pt-31 sm:px-8 sm:pb-24 lg:px-16 lg:pb-32 lg:pt-39"
      >
        <div className="mx-auto max-w-360 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8">
          <h1 className={`lg:col-span-8 ${HERO_HEADLINE_CLASSES}`} id="promociones-hero-heading">
            <span className="block">{PROMOCION_HEADLINE[0]}</span>
            <span className="block">{PROMOCION_HEADLINE[1]}</span>
            <span className="block text-marketing-accent">{PROMOCION_HEADLINE[2]}</span>
          </h1>

          <div className="mt-8 lg:col-span-4 lg:mb-1 lg:mt-0">
            <p className="max-w-md border-l-2 border-marketing-accent pl-5 font-marketing-body text-sm leading-5 text-marketing-menu-foreground sm:text-base sm:leading-6">
              {PROMOCION_SUPPORTING_LINE}{" "}
              <span aria-hidden="true">·</span>{" "}
              <span className="font-bold tracking-[0.08em] text-marketing-foreground">
                {PROMOCION_HASHTAG}
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a className={PRIMARY_ACTION_CLASSES} href={MARKETING_WHATSAPP_PROMOCIONES_URL}>
                QUIERO EL SEGUNDO GRATIS
              </a>
              {/* Raw public file: a plain anchor so the browser downloads it. */}
              <a
                className={promocionesStyles.flyerLink}
                download
                href={MARKETING_PROMOCION_FLYER_PATH}
              >
                DESCARGAR EL FOLLETO
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="promociones-disciplinas-heading"
        className="border-b-2 border-marketing-section-border bg-marketing-muted px-5 py-18 sm:px-8 sm:py-24 lg:px-16 lg:py-32"
        id="disciplinas"
      >
        <div className="mx-auto max-w-360">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2
              className={`${SECTION_TITLE_CLASSES} lg:col-span-7`}
              id="promociones-disciplinas-heading"
            >
              LO QUE SE TRABAJA
              <br />
              EN CLASE.
            </h2>
            <p className={`max-w-lg lg:col-span-5 ${BODY_TEXT_CLASSES}`}>
              Las seis se trabajan en el mismo tatami, con el mismo sensei y la misma progresión
              por grados: la promoción cambia lo que pagás, no lo que aprendés.
            </p>
          </div>

          <ul className={promocionesStyles.disciplinesIndex}>
            {PROMOCION_DISCIPLINES.map((discipline) => (
              <li className={promocionesStyles.disciplineRow} key={discipline.name}>
                <span className={promocionesStyles.disciplineName}>{discipline.name}</span>
                {discipline.detail ? (
                  <span className={promocionesStyles.disciplineDetail}>{discipline.detail}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="promociones-cierre-heading"
        className="border-b-2 border-marketing-section-border bg-marketing-surface px-5 py-18 sm:px-8 sm:py-24 lg:px-16 lg:py-28"
        id="cierre"
      >
        <div className="mx-auto max-w-360">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2
              className={`${SECTION_TITLE_CLASSES} lg:col-span-8`}
              id="promociones-cierre-heading"
            >
              ELEGÍ TU SEDE
              <br />
              Y CONSULTA.
            </h2>
            <div className="lg:col-span-4 lg:mb-2">
              <p className={`max-w-md ${BODY_TEXT_CLASSES}`}>
                Cada sede tiene sus propios horarios y sus grupos por edad y nivel. Consulta por
                la promoción en la que te quede más cerca y ven a mirar una clase antes de
                decidirte.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link className={PRIMARY_ACTION_CLASSES} href="/#sedes">
                  VER SEDES Y HORARIOS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
