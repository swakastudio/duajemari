
"use client"

import Ayat from "../components/Ayat"
import LoveStory from "../components/LoveStory"
import BrideGroom from "../components/BrideGroom"
import MenghitungHari from "../components/MenghitungHari"
import HariBahagia from "../components/HariBahagia"
import Galeri from "../components/Galeri"
import VideoSection from "../components/VideoSection"
import WeddingEnvelope from "../components/WeddingEnvelope"
import GuestWish from "../components/GuestWish"
import Closing from "../components/Closing"
import { useEffect } from "react"

export default function InvitationPage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event("wedding:open"))
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  return (
  
  return (
    <main className="relative w-full overflow-x-hidden bg-[#F4EFEA]">

      {/* AYAT - TANPA BACKGROUND ILUSTRASI */}
      <Ayat />

      {/* BACKGROUND UTAMA */}
      <div className="relative isolate w-full">

        {/* BACKGROUND IMAGE */}
        <img
          src="/rizky-gresya/rg-invitation-bg.jpg"
          alt=""
          className="
            absolute
            top-0
            left-0
            z-0
            w-full
            h-auto
            pointer-events-none
          "
        />

        {/* SOFT OVERLAY */}
        <div className="
          absolute
          inset-0
          z-10
          bg-white/45
          pointer-events-none
        " />

        {/* KONTEN UNDANGAN */}
        <div className="relative z-20 w-full">

          <LoveStory />

          <BrideGroom />

          <MenghitungHari />

          <HariBahagia />

          <Galeri />

          <VideoSection />

          <WeddingEnvelope />

          <GuestWish slug="rizky-gresya" />

          <Closing />

        </div>
      </div>

    </main>
  )
}
