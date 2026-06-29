import { MusicPlayer } from "@/components/music-player"
import { Hero } from "@/components/hero"
import { Countdown } from "@/components/countdown"
import { Family } from "@/components/family"
import { Venue } from "@/components/venue"
import { Gallery } from "@/components/gallery"
import { Share } from "@/components/share"

export default function Page() {
  return (
    <main className="min-h-screen">
      <MusicPlayer />
      <Hero />
      <Countdown />
      <Family />
      <Venue />
      <Gallery />
      <Share />
    </main>
  )
}
