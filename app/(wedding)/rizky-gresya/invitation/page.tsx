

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
import MusicPlayer from "../components/MusicPlayer"


export default function InvitationPage() {
  return (
    <main className="relative w-full overflow-x-hidden bg-[#F4EFEA]">

      {/* AYAT - TANPA BACKGROUND ILUSTRASI */}
      <Ayat />

      {/* BACKGROUND UTAMA */}
      <div className="relative isolate w-full">

        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="/rizky-gresya/rg-invitation-bg.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-fill"
          />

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

      {/* MUSIC PLAYER */}
      <MusicPlayer />

    </main>
  )
}
