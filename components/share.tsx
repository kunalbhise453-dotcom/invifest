"use client"

import { weddingData } from "@/lib/wedding-data"
import { Ornament } from "@/components/ornament"
import { Share2 } from "lucide-react"

export function Share() {
  const { groom, bride, weddingDate, venue } = weddingData

  const shareOnWhatsApp = () => {
    const url = typeof window !== "undefined" ? window.location.href : ""
    const msg = `*लग्नाचे आमंत्रण*\n\n*${groom.marathi}* आणि *${bride.marathi}* यांच्या शुभविवाहास सादर निमंत्रण!\n\nतारीख: ${weddingDate}\nस्थळ: ${venue.marathi}\n\n${url}`
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank")
  }

  return (
    <section className="bg-primary px-4 py-20 text-center text-primary-foreground">
      <div className="mx-auto max-w-lg">
        <Ornament className="mb-6" />
        <h2 className="font-marathi text-3xl font-bold sm:text-4xl">आमंत्रण द्या</h2>
        <p className="font-marathi mt-3 opacity-90">
          तुमच्या नातेवाईक आणि मित्रांना हे आमंत्रण WhatsApp वर पाठवा
        </p>
        <p className="mt-1 text-sm opacity-70">Share this invitation with family &amp; friends</p>

        <button
          onClick={shareOnWhatsApp}
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-accent px-9 py-4 text-lg font-bold text-accent-foreground shadow-xl transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Share2 className="h-5 w-5" />
          <span className="font-marathi">WhatsApp वर शेअर करा</span>
        </button>

        <p className="mt-10 text-sm opacity-60">
          {groom.name} &amp; {bride.name} &middot; {new Date(weddingDate).getFullYear()}
        </p>
      </div>
    </section>
  )
}
