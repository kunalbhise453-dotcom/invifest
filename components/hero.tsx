import Image from "next/image"
import { weddingData } from "@/lib/wedding-data"
import { Ornament } from "@/components/ornament"

export function Hero() {
  const date = new Date(weddingData.weddingDate)
  const formattedDate = date.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />

      <Image
        src="/hero-floral.png"
        alt=""
        width={520}
        height={130}
        className="animate-float pointer-events-none mb-6 w-64 max-w-full opacity-90 sm:w-80"
        priority
      />

      <p className="font-marathi text-base tracking-[0.3em] text-primary sm:text-lg">|| श्री गणेशाय नमः ||</p>
      <p className="mt-2 text-xs uppercase tracking-[0.35em] text-muted-foreground">With the blessings of God</p>

      <div className="mt-10 animate-fade-up">
        <h1 className="font-display text-5xl font-bold leading-none text-primary sm:text-7xl md:text-8xl">
          {weddingData.groom.name}
        </h1>
        <Ornament className="my-5" />
        <h1 className="font-display text-5xl font-bold leading-none text-primary sm:text-7xl md:text-8xl">
          {weddingData.bride.name}
        </h1>
      </div>

      <p className="font-marathi mt-6 text-xl text-foreground sm:text-2xl">
        {weddingData.groom.marathi} <span className="text-accent">&middot;</span> {weddingData.bride.marathi}
      </p>

      <div className="mt-10 rounded-2xl border border-accent/40 bg-card/70 px-8 py-5 shadow-sm backdrop-blur">
        <p className="font-marathi text-xs uppercase tracking-[0.3em] text-muted-foreground">शुभविवाह &middot; Wedding</p>
        <p className="mt-2 font-display text-2xl font-bold text-primary sm:text-3xl">{formattedDate}</p>
        <p className="font-marathi mt-1 text-accent-foreground">{weddingData.weddingTime}</p>
      </div>
    </section>
  )
}
