
"use client"

import { useEffect, useRef, useState } from "react"

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  const playMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      audio.volume = 0
      await audio.play()
      setPlaying(true)

      // Smooth fade-in
      let volume = 0
      const fade = window.setInterval(() => {
        volume = Math.min(volume + 0.05, 0.5)
        audio.volume = volume

        if (volume >= 0.5) {
          window.clearInterval(fade)
        }
      }, 100)
    } catch {
      setPlaying(false)
      console.log("Musik tidak dapat diputar")
    }
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      await playMusic()
    }
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleEnded = () => setPlaying(false)
    const handlePause = () => setPlaying(false)
    const handlePlay = () => setPlaying(true)

    audio.addEventListener("ended", handleEnded)
    audio.addEventListener("pause", handlePause)
    audio.addEventListener("play", handlePlay)

    return () => {
      audio.removeEventListener("ended", handleEnded)
      audio.removeEventListener("pause", handlePause)
      audio.removeEventListener("play", handlePlay)
    }
  }, [])

  return (
    <div className="fixed left-4 bottom-5 z-[100] flex flex-col items-center gap-2">

      <audio
        ref={audioRef}
        loop
        preload="auto"
      >
        <source
          src="/rizky-gresya/music-piano.mp3"
          type="audio/mpeg"
        />
      </audio>

      <button
        onClick={toggleMusic}
        aria-label={playing ? "Pause music" : "Play music"}
        className="w-10 h-10 rounded-full overflow-hidden shadow-xl
        transition duration-300 active:scale-90"
        style={{
          animation: playing
            ? "spinSlow 8s linear infinite"
            : "none"
        }}
      >
        <img
          src="/rizky-gresya/music-disc.webp"
          alt="Music disc"
          className="w-full h-full object-cover"
        />
      </button>

      <p className="text-[9px] tracking-wider text-[#661321]">
        {playing ? "PAUSE MUSIC" : "PLAY MUSIC"}
      </p>

    </div>
  )
}
