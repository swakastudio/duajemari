
"use client"

import { useEffect, useRef } from "react"

export default function Closing() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const elements = section.querySelectorAll(".fade-up")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[720px] md:min-h-[850px] bg-[#F4EFEA] px-5 pt-16 pb-0 overflow-hidden flex flex-col items-center"
    >

      {/* GLASS PANEL */}
      <div className="fade-up relative z-10 w-full max-w-xl rounded-b-[36px] rounded-t-[36px] border border-white/60 bg-white/35 backdrop-blur-xl shadow-[0_15px_50px_rgba(70,35,55,0.08)] px-7 py-14 md:px-12 md:py-16 text-center">

        {/* THANK YOU */}
        <p className="font-light text-[13px] md:text-[14px] leading-[2] tracking-wide text-[#665D5B]">
          Merupakan suatu kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir dan memberikan
          doa restu untuk pernikahan kami.
        </p>

        {/* DECORATIVE STAR */}
        <div className="my-9 text-[#B67A7D] text-xl">
          ✦
        </div>

        {/* CLOSING TITLE */}
        <h2 className="font-light text-[13px] md:text-[14px] tracking-[0.35em] text-[#51464A]">
          Terima Kasih
        </h2>

        {/* NAMES */}
        <p className="mt-7 font-ltsip text-[32px] md:text-[40px] italic tracking-[0.04em] text-[#661321]">
          Rizky &amp; Gresya
        </p>

        {/* DATE */}
        <p className="mt-7 text-[11px] md:text-[12px] tracking-[0.35em] text-[#697551]">
          12 · 20 · 12 · 2026
        </p>

      </div>

      {/* FOOTER BRAND */}
      <div className="relative z-20 mt-auto pt-16 pb-12 text-center">

        <p className="text-[9px] md:text-[10px] tracking-[0.4em] text-[#51464A]">
          DIBUAT OLEH
        </p>

        <div className="mt-4 inline-flex items-center justify-center rounded-full border border-white/70 bg-white/45 backdrop-blur-xl shadow-[0_5px_25px_rgba(70,35,55,0.08)] px-12 py-4">
          <span className="text-[12px] tracking-[0.35em] text-[#661321]">
            duajemari
          </span>
        </div>

      </div>

      {/* BOTTOM FLOWERS */}
      <div className="absolute bottom-0 left-0 z-10 w-full pointer-events-none">
        <img
          src="/rizky-gresya/bottom-flo.gif"
          alt=""
          className="block w-full h-auto object-contain object-bottom"
        />
      </div>

    </section>
  )
}
