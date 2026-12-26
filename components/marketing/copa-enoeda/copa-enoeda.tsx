import Image from "next/image"
import Link from "next/link"

import styles from "@/components/marketing/marketing.module.css"
import {
  MARKETING_COPA_CATEGORIES_PDF_PATH,
  MARKETING_WHATSAPP_COPA_URL,
} from "@/components/marketing/shared/contact"

import { CopaCategoryExplorer } from "./category-explorer"
import {
  COPA_EVENT,
  COPA_GALLERY,
  COPA_HERO_IMAGE,
} from "./copa-config"
import copaStyles from "./copa-enoeda.module.css"
import { CopaReveal } from "./copa-reveal"

const PRIMARY_ACTION_CLASSES = `${styles.hardShadow} inline-flex min-h-11 items-center border-2 border-marketing-surface bg-marketing-accent px-6 py-4 font-marketing-display text-2xl tracking-[0.04em] text-marketing-foreground transition-colors hover:bg-marketing-deep-accent active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-marketing-foreground motion-reduce:transition-none motion-reduce:active:scale-100`

const HERO_HEADLINE_CLASSES =
  "font-marketing-display text-[clamp(3.75rem,8.5vw,6rem)] leading-[0.84] tracking-[-0.02em] text-marketing-foreground"

const SECTION_TITLE_CLASSES =
  "font-marketing-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[0.86] tracking-[-0.02em] text-marketing-foreground"

const BODY_TEXT_CLASSES =
  "font-marketing-body text-sm leading-6 text-marketing-foreground sm:text-base sm:leading-6"

const GALLERY_SLOT_CLASSES = {
  a: copaStyles.galleryA,
  b: copaStyles.galleryB,
  c: copaStyles.galleryC,
  d: copaStyles.galleryD,
  e: copaStyles.galleryE,
} as const

export function MarketingCopaEnoeda() {
  return (
    <main>
      <section
        aria-labelledby="copa-hero-heading"
        className="relative overflow-hidden border-b-2 border-marketing-section-border bg-marketing-surface px-5 pb-16 pt-30 sm:px-8 sm:pb-24 lg:px-16 lg:pb-28 lg:pt-36"
        id="inicio"
      >
        <div className="mx-auto max-w-360">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <h1 className={HERO_HEADLINE_CLASSES} id="copa-hero-heading">
                <span className={copaStyles.heroLineClip}>
                  <span
                    className={`${copaStyles.heroLineInner} ${copaStyles.heroLineDelay0}`}
                  >
                    {COPA_EVENT.headlineLines[0]}
                  </span>
                </span>
                <span className={copaStyles.heroLineClip}>
                  <span
                    className={`${copaStyles.heroLineInner} ${copaStyles.heroLineDelay1}`}
                  >
                    {COPA_EVENT.headlineLines[1]}
                  </span>
                </span>
                <span className={copaStyles.heroLineClip}>
                  <span
                    className={`${copaStyles.heroLineInner} ${copaStyles.heroLineDelay2} text-marketing-accent`}
                  >
                    {COPA_EVENT.headlineLines[2]}
                  </span>
                </span>
              </h1>

              <p
                className={`${copaStyles.heroLeadEnter} mt-7 max-w-xl font-marketing-body text-base leading-6 text-marketing-menu-foreground sm:text-lg sm:leading-7`}
              >
                {COPA_EVENT.lead}
              </p>

              <div
                className={`${copaStyles.heroActionsEnter} mt-8 flex flex-wrap items-center gap-x-8 gap-y-4`}
              >
                <a
                  className={PRIMARY_ACTION_CLASSES}
                  href={MARKETING_WHATSAPP_COPA_URL}
                >
                  CONSULTAR POR WHATSAPP
                </a>
                <a className={copaStyles.editorialLink} href="#categorias">
                  VER CATEGORÍAS
                </a>
              </div>
            </div>

            <figure className={`lg:col-span-5 ${copaStyles.heroPhoto}`}>
              <div className={copaStyles.heroPhotoFrame}>
                <Image
                  alt={COPA_HERO_IMAGE.alt}
                  className={copaStyles.heroImage}
                  priority
                  sizes={COPA_HERO_IMAGE.sizes}
                  src={COPA_HERO_IMAGE.image}
                />
              </div>
            </figure>
          </div>

          <dl className={copaStyles.factsStrip}>
            {COPA_EVENT.facts.map((fact) => (
              <div className={copaStyles.factCell} key={fact.label}>
                <dt className={copaStyles.factLabel}>{fact.label}</dt>
                <dd className={copaStyles.factValue}>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="copa-modalidades-heading"
        className={`${styles.anchorTarget} border-b-2 border-marketing-section-border bg-marketing-muted px-5 py-18 sm:px-8 sm:py-24 lg:px-16 lg:py-28`}
        id="modalidades"
      >
        <div className="mx-auto max-w-360">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2
              className={`${SECTION_TITLE_CLASSES} lg:col-span-7`}
              id="copa-modalidades-heading"
            >
              CUATRO MODALIDADES,
              <br />
              UN SOLO TATAMI.
            </h2>
            <div className="lg:col-span-5">
              <p className={`max-w-xl ${BODY_TEXT_CLASSES}`}>
                Abierto a delegaciones, clubes y competidores individuales desde
                exhibición infantil hasta Master y Para Karate. Cada categoría
                tiene su código oficial para agilizar la inscripción y el armado
                de llaves.
              </p>
              <p className="mt-4 font-marketing-body text-xs font-bold uppercase tracking-[0.12em] text-marketing-menu-foreground">
                {COPA_EVENT.institutionalLine}
              </p>
            </div>
          </div>

          <CopaReveal variant="list">
            <ul className={copaStyles.modalitiesIndex}>
              {COPA_EVENT.modalities.map((modality) => (
                <li className={copaStyles.modalityRow} key={modality.name}>
                  <span className={copaStyles.modalityName}>
                    {modality.name}
                  </span>
                  <span className={copaStyles.modalityDetail}>
                    {modality.detail}
                  </span>
                </li>
              ))}
            </ul>
          </CopaReveal>
        </div>
      </section>

      <section
        aria-labelledby="copa-categorias-heading"
        className={`${styles.anchorTarget} border-b-2 border-marketing-section-border bg-marketing-surface px-5 py-18 sm:px-8 sm:py-24 lg:px-16 lg:py-28`}
        id="categorias"
      >
        <div className="mx-auto max-w-360">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2
              className={`${SECTION_TITLE_CLASSES} lg:col-span-7`}
              id="copa-categorias-heading"
            >
              CATEGORÍAS OFICIALES.
            </h2>
            <p className={`max-w-xl lg:col-span-5 ${BODY_TEXT_CLASSES}`}>
              Aquí ves una muestra por división. Busca un código puntual (por
              ejemplo B143, K23 o E011) o descarga el PDF oficial con las 252
              categorías.
            </p>
          </div>

          <CopaCategoryExplorer />
        </div>
      </section>

      <section
        aria-labelledby="copa-logistica-heading"
        className={`${styles.anchorTarget} border-b-2 border-marketing-section-border bg-marketing-muted px-5 py-18 sm:px-8 sm:py-24 lg:px-16 lg:py-28`}
        id="logistica"
      >
        <div className="mx-auto max-w-360">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2
              className={`${SECTION_TITLE_CLASSES} lg:col-span-7`}
              id="copa-logistica-heading"
            >
              SEDE, JORNADA
              <br />
              Y BASES.
            </h2>
            <p className={`max-w-xl lg:col-span-5 ${BODY_TEXT_CLASSES}`}>
              La estructura de la jornada ya está definida. Fecha, coliseo,
              horarios exactos y convocatoria completa se publicarán aquí apenas
              queden confirmados.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h3 className="font-marketing-display text-3xl tracking-[0.02em] text-marketing-foreground">
                CRONOGRAMA TENTATIVO
              </h3>
              <CopaReveal variant="list">
                <ol className={copaStyles.scheduleList}>
                  {COPA_EVENT.logistics.schedule.map((stage) => (
                    <li className={copaStyles.scheduleRow} key={stage.title}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-marketing-body text-base font-bold uppercase tracking-[0.06em] text-marketing-foreground">
                          {stage.title}
                        </span>
                        <span className="font-marketing-body text-xs font-bold uppercase tracking-[0.12em] text-marketing-menu-border">
                          {stage.time}
                        </span>
                      </div>
                      <p className="font-marketing-body text-sm leading-6 text-marketing-menu-foreground">
                        {stage.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </CopaReveal>
            </div>

            <CopaReveal
              className="grid content-start gap-10 lg:col-span-5"
              variant="rise"
            >
              <div className={copaStyles.logisticsBlock}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-marketing-display text-3xl tracking-[0.02em] text-marketing-foreground">
                    {COPA_EVENT.logistics.venue.heading}
                  </h3>
                  <span className="font-marketing-body text-xs font-bold uppercase tracking-[0.12em] text-marketing-menu-border">
                    {COPA_EVENT.logistics.venue.status}
                  </span>
                </div>
                <p className={`mt-3 ${BODY_TEXT_CLASSES}`}>
                  {COPA_EVENT.logistics.venue.detail}
                </p>
              </div>

              <div className={copaStyles.logisticsBlock}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-marketing-display text-3xl tracking-[0.02em] text-marketing-foreground">
                    {COPA_EVENT.logistics.rules.heading}
                  </h3>
                  <span className="font-marketing-body text-xs font-bold uppercase tracking-[0.12em] text-marketing-menu-border">
                    {COPA_EVENT.logistics.rules.status}
                  </span>
                </div>
                <ul className="mt-4 grid gap-3 p-0 list-none">
                  {COPA_EVENT.logistics.rules.items.map((item) => (
                    <li
                      className="border-b border-marketing-section-border/30 pb-3 font-marketing-body text-sm leading-6 text-marketing-menu-foreground last:border-b-0 last:pb-0"
                      key={item}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </CopaReveal>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="copa-galeria-heading"
        className={`${styles.anchorTarget} border-b-2 border-marketing-section-border bg-marketing-surface px-5 py-18 sm:px-8 sm:py-24 lg:px-16 lg:py-28`}
        id="galeria"
      >
        <div className="mx-auto max-w-360">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2
              className={`${SECTION_TITLE_CLASSES} lg:col-span-7`}
              id="copa-galeria-heading"
            >
              EL NIVEL DEL TATAMI.
            </h2>
            <p className={`max-w-xl lg:col-span-5 ${BODY_TEXT_CLASSES}`}>
              Formación, combate y comunidad en el tatami de ENOEDA Dojo: el
              mismo estándar técnico que impulsa la III Copa Keinosuke Enoeda.
            </p>
          </div>

          <CopaReveal variant="gallery">
            <div className={copaStyles.galleryGrid}>
              {COPA_GALLERY.map((photo, index) => (
                <figure
                  className={`${copaStyles.galleryItem} ${GALLERY_SLOT_CLASSES[photo.slot]}`}
                  key={photo.slot}
                >
                  <div
                    className={
                      index === 0
                        ? `${copaStyles.galleryTile} ${copaStyles.galleryTileAccent}`
                        : copaStyles.galleryTile
                    }
                  >
                    <Image
                      alt={photo.alt}
                      className={copaStyles.galleryImage}
                      fill
                      sizes={photo.sizes}
                      src={photo.image}
                    />
                  </div>
                </figure>
              ))}
            </div>
          </CopaReveal>
        </div>
      </section>

      <section
        aria-labelledby="copa-inscripciones-heading"
        className={`${styles.anchorTarget} border-b-2 border-marketing-section-border bg-marketing-muted px-5 py-18 sm:px-8 sm:py-24 lg:px-16 lg:py-28`}
        id="inscripciones"
      >
        <div className="mx-auto max-w-360">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2
              className={`${SECTION_TITLE_CLASSES} lg:col-span-7`}
              id="copa-inscripciones-heading"
            >
              INSCRIPCIONES
              <br />
              PRÓXIMAMENTE.
            </h2>
            <CopaReveal className="lg:col-span-5" variant="rise">
              <p className={`max-w-xl ${BODY_TEXT_CLASSES}`}>
                El formulario de inscripción en línea se habilitará en la
                siguiente etapa. Si eres sensei, jefe de delegación o competidor
                y quieres recibir el aviso de apertura o resolver dudas,
                escríbenos directo o descarga el catálogo oficial.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <a
                  className={PRIMARY_ACTION_CLASSES}
                  href={MARKETING_WHATSAPP_COPA_URL}
                >
                  CONSULTAR DELEGACIONES
                </a>
                <a
                  className={copaStyles.editorialLink}
                  download
                  href={MARKETING_COPA_CATEGORIES_PDF_PATH}
                >
                  DESCARGAR PDF OFICIAL
                </a>
                <Link className={copaStyles.editorialLink} href="/karate">
                  CONOCER EL DOJO
                </Link>
              </div>
            </CopaReveal>
          </div>
        </div>
      </section>
    </main>
  )
}
