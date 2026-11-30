
"use client"

import Ayat from "../components/Ayat"
import BrideGroom from "../components/BrideGroom"

export default function InvitationPage() {
  return (
    <main className="relative w-full overflow-x-hidden bg-[#B39BC9]">
      <div className="relative w-full">

        {/* BACKGROUND */}
        <img
          src="/rizky-gresya/rg-invitation-bg.jpg"
          alt=""
          className="block w-full h-auto"
        />

        {/* SOFT WHITE OVERLAY */}
        <div className="absolute inset-0 bg-white/65 pointer-events-none" />

        {/* INVITATION CONTENT */}
        <div className="absolute inset-0">
          <div className="absolute top-[55%] left-0 w-full">
            <Ayat />
    <BrideGroom />
          </div>
        </div>

      </div>
    </main>
  )
}
