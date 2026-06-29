"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { weddingData } from "@/lib/wedding-data"
import { Ornament } from "@/components/ornament"

export function Gallery() {
  const { photos } = weddingData
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const close = () => setOpenIndex(null)
  const prev = () => setOpenIndex((i) => (i === null ? i : (i - 1 + photos.length) % photos.length))
  const next = () => setOpenIndex((i) => (i === null ? i : (i + 1) % photos.length))

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [openIndex, photos.length])

  return (
    <section className="px-4 py-20">
      <div className="text-center">
        <h2 className="font-marathi text-3xl font-bold text-primary sm:text-4xl">फोटो गॅलरी</h2>
        <p className="mt-2 text-sm uppercase tracking-[0.3em] text-muted-foreground">Photo Gallery</p>
        <Ornament className="mt-5" />
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-3">
        {photos.map((photo, i) => (
          <button
            key={i}
            onClick={() => setOpenIndex(i)}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-accent/20 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Image
              src={photo.src || "/placeholder.svg"}
              alt={photo.caption}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <span className="font-marathi absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/80 to-transparent p-3 text-left text-xs font-medium text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">
              {photo.caption}
            </span>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
        >
          <button
            aria-label="Close"
            onClick={close}
            className="absolute right-4 top-4 text-primary-foreground transition-transform hover:scale-110"
          >
            <X className="h-8 w-8" />
          </button>
          <button
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            className="absolute left-2 text-primary-foreground transition-transform hover:scale-110 sm:left-6"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>
          <figure className="relative max-h-[85vh] max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={photos[openIndex].src || "/placeholder.svg"}
              alt={photos[openIndex].caption}
              width={900}
              height={900}
              className="max-h-[80vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="font-marathi mt-3 text-center text-primary-foreground">
              {photos[openIndex].caption}
            </figcaption>
          </figure>
          <button
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            className="absolute right-2 text-primary-foreground transition-transform hover:scale-110 sm:right-6"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
        </div>
      )}
    </section>
  )
}
