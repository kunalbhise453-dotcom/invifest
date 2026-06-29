"use client"

import { useEffect, useState } from "react"
import { weddingData } from "@/lib/wedding-data"

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number }

function getTimeLeft(): TimeLeft {
  const diff = new Date(weddingData.weddingDate).getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTimeLeft(getTimeLeft())
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(timer)
  }, [])

  const items = [
    { label: "दिवस | Days", value: timeLeft?.days },
    { label: "तास | Hours", value: timeLeft?.hours },
    { label: "मिनिटे | Minutes", value: timeLeft?.minutes },
    { label: "सेकंद | Seconds", value: timeLeft?.seconds },
  ]

  return (
    <section className="bg-primary px-4 py-16 text-primary-foreground">
      <h2 className="font-marathi text-center text-sm uppercase tracking-[0.3em] opacity-80">
        लग्नाला उरलेले दिवस &middot; Days Until Our Wedding
      </h2>
      <div className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-3 sm:gap-5">
        {items.map((item) => (
          <div
            key={item.label}
            className="w-20 rounded-2xl border border-accent/30 bg-primary-foreground/10 p-4 text-center backdrop-blur sm:w-28 sm:p-5"
          >
            <div className="font-display text-3xl font-bold text-accent sm:text-5xl">
              {item.value === undefined ? "--" : String(item.value).padStart(2, "0")}
            </div>
            <div className="font-marathi mt-2 text-[0.65rem] leading-tight opacity-80 sm:text-xs">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
