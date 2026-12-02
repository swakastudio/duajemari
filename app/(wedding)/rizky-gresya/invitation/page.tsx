
"use client"

import { useEffect, useRef } from "react"
import Ayat from "../components/Ayat"
import LoveStory from "../components/LoveStory"
import BrideGroom from "../components/BrideGroom"
import MenghitungHari from "../components/MenghitungHari"
import HariBahagia from "../components/HariBahagia"
import Galeri from "../components/Galeri"
import WeddingEnvelope from "../components/WeddingEnvelope"
import GuestWish from "../components/GuestWish"
import Closing from "../components/Closing"

export default function InvitationPage() {
  const backgroundRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0

    const updateParallax = () => {
      if (frame) return

      frame = requestAnimationFrame(() => {
        const scrollY = window.scrollY

        if (backgroundRef.current) {
          backgroundRef.current.style.transform =
            `translate3d(0, ${scrollY * 0.12}px, 0)`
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
    <main className="relative w-full overflow-x-hidden bg-[#F4EFEA]">

      {/* BACKGROUND PARALLAX */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        <div
          ref={backgroundRef}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/rizky-gresya/rg-invitation-bg.jpg"
            alt=""
            className="w-full h-full object-cover object-top"
          />

          <div className="absolute inset-0 bg-white/65" />
        </div>

      </div>

      {/* INVITATION CONTENT */}
      <div className="relative z-10 w-full pt-0">

        <Ayat />

        <LoveStory />

        <BrideGroom />

        <MenghitungHari />

        <HariBahagia />

        <Galeri />

        <WeddingEnvelope />

        <GuestWish slug="rizky-gresya" />

        <Closing />

      </div>

    </main>
  )
}
