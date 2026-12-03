
"use client"

import { useEffect, useRef, useState } from "react"

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const fadeRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [playing, setPlaying] = useState(false)

  const clearFade = () => {
    if (fadeRef.current) {
      clearInterval(fadeRef.current)
      fadeRef.current = null
    }
  }

  const playMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      clearFade()
      audio.volume = 0
      await audio.play()

      let volume = 0

      fadeRef.current = setInterval(() => {
        volume = Math.min(volume + 0.05, 0.5)
        audio.volume = volume

        if (volume >= 0.5) {
          clearFade()
        }
      }, 100)

      setPlaying(true)
    } catch (error) {
      console.error("Musik gagal diputar:", error)
      setPlaying(false)
    }
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.paused) {
      audio.pause()
      clearFade()
      setPlaying(false)
    } else {
      await playMusic()
    }
  }

useEffect(() => {
  const audio = audioRef.current
  if (!audio) return

  const handlePlay = () => setPlaying(true)
  const handlePause = () => setPlaying(false)

 const handleInvitationOpen = async () => {
  console.log("EVENT WEDDING OPEN DITERIMA")

  const audio = audioRef.current
  if (!audio) {
    console.log("AUDIO ELEMENT TIDAK DITEMUKAN")
    return
  }

  console.log("Mencoba memutar audio...")

  try {
    audio.volume = 0
    await audio.play()
    console.log("MUSIK BERHASIL DIPUTAR")

    let volume = 0
    clearFade()

    fadeRef.current = setInterval(() => {
      volume = Math.min(volume + 0.05, 0.5)
      audio.volume = volume

      if (volume >= 0.5) clearFade()
    }, 100)

    setPlaying(true)
  } catch (error) {
    console.error("AUTOPLAY GAGAL:", error)
  }
}

  audio.addEventListener("play", handlePlay)
  audio.addEventListener("pause", handlePause)
  window.addEventListener("wedding:open", handleInvitationOpen)

  return () => {
    audio.removeEventListener("play", handlePlay)
    audio.removeEventListener("pause", handlePause)
    window.removeEventListener("wedding:open", handleInvitationOpen)
    clearFade()
  }
}, [])

  return (
    <div className="fixed left-4 bottom-5 z-[100] flex flex-col items-center gap-2">

      <audio
        ref={audioRef}
        loop
        preload="none"
        src="https://cbyxqboicllitkgnurek.supabase.co/storage/v1/object/public/wedding-assets/background-music-1.mp3"
      />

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
          src="/firoh-arofi/music-disc.webp"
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
