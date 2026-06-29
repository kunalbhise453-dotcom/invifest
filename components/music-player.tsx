"use client"

import { useRef, useState } from "react"
import { Music, VolumeX } from "lucide-react"

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false))
    }
  }

  return (
    <>
      {/* Add your song at public/music/wedding.mp3 */}
      <audio ref={audioRef} loop preload="none">
        <source src="/music/wedding.mp3" type="audio/mpeg" />
      </audio>
      <button
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        className="fixed right-4 top-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-1 ring-accent/40 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {isPlaying ? <VolumeX className="h-5 w-5" /> : <Music className="h-5 w-5" />}
      </button>
    </>
  )
}
