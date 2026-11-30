
"use client"

import { useEffect, useRef } from "react"
import Ayat from "../components/Ayat"
import BrideGroom from "../components/BrideGroom"
import MenghitungHari from "../components/MenghitungHari"

export default function InvitationPage() {
  const backgroundRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    let frame = 0

    const updateParallax = () => {
      if (frame) return

      frame = requestAnimationFrame(() => {
        const scrollY = window.scrollY

        if (backgroundRef.current) {
          backgroundRef.current.style.transform =
            `translate3d(0, ${scrollY * 0.18}px, 0)`
        }

        frame = 0
      })
    }

    window.addEventListener("scroll", updateParallax, {
      passive: true,
    })

    return () => {
      window.removeEventListener("scroll", updateParallax)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <main className="relative w-full overflow-x-hidden bg-[#B39BC9]">

      {/* BACKGROUND PARALLAX */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          ref={backgroundRef}
          src="/rizky-gresya/rg-invitation-bg.jpg"
          alt=""
          className="block w-full h-auto will-change-transform"
        />

        <div className="absolute inset-0 bg-white/65" />
      </div>

      {/* INVITATION CONTENT */}
      <div className="relative z-10 w-full pt-0">

        <Ayat />

        <BrideGroom />

        <MenghitungHari />

      </div>

    </main>
  )
}
