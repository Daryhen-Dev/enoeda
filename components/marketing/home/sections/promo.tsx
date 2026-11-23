import Link from "next/link"

/**
 * The running promotion announced between the two disciplines and the dojo
 * stories. It only routes: the offer, the flyer and the WhatsApp action live
 * on /promociones, so removing the promotion later means deleting this band
 * and that page, with no other copy to hunt down.
 */
export function MarketingPromo() {
  return (
    <section
      aria-labelledby="promo-heading"
      className="border-b-2 border-marketing-section-border bg-marketing-accent px-5 py-14 sm:px-8 sm:py-16 lg:px-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-360 gap-8 lg:grid-cols-12 lg:items-end">
        <h2
          className="font-marketing-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.85] tracking-[-0.02em] text-marketing-foreground lg:col-span-8"
          id="promo-heading"
        >
          <span className="block">PAGÁS UN MES.</span>
          <span className="block">EL SEGUNDO VA GRATIS.</span>
        </h2>
        <div className="lg:col-span-4 lg:mb-2">
          <Link
            className="inline-flex min-h-11 items-center justify-center border-2 border-marketing-foreground px-6 py-4 font-marketing-display text-2xl tracking-[0.04em] text-marketing-foreground transition-transform hover:-translate-x-1 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-marketing-foreground motion-reduce:transition-none motion-reduce:hover:translate-x-0 motion-reduce:hover:translate-y-0"
            href="/promociones"
          >
            VER LA PROMOCIÓN
          </Link>
        </div>
      </div>
    </section>
  )
}
