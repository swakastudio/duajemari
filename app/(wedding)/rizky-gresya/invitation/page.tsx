

"use client"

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
  return (
    <main className="relative w-full overflow-x-hidden bg-[#F4EFEA]">

      {/* AYAT - TANPA BACKGROUND ILUSTRASI */}
      <Ayat />

      {/* BACKGROUND UTAMA */}
      <div className="relative isolate w-full">

        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="relative w-full">
  {/* Background image */}
  <img
    src="/rizky-gresya/rg-invitation-bg.jpg"
    alt=""
    className="absolute top-0 left-0 w-full h-auto -z-10"
  />

  {/* Seluruh konten undangan */}
  {children}
</div>

          {/* SOFT OVERLAY */}
          <div className="absolute inset-0 bg-white/45" />
        </div>

        {/* KONTEN UNDANGAN */}
        <div className="relative z-10 w-full">

          <LoveStory />

          <BrideGroom />

          <MenghitungHari />

          <HariBahagia />

          <Galeri />

          <WeddingEnvelope />

          <GuestWish slug="rizky-gresya" />

          <Closing />

        </div>
      </div>


    </main>
  )
}
