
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
      className="relative w-full px-5 pt-20 pb-64 md:pt-28 md:pb-80 overflow-hidden flex flex-col items-center"
    >

      <div className="relative z-10 w-full max-w-xl mx-auto text-center">

        {/* TOP DECORATION */}
        <div className="fade-up flex items-center justify-center gap-4 mb-8">
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#B67A7D]" />
          <span className="text-[#B67A7D] text-xl">✦</span>
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#B67A7D]" />
        </div>

        {/* CLOSING HEADING */}
        <h2 className="fade-up font-ltsip text-[28px] md:text-[36px] tracking-[0.08em] text-[#661321]">
          Sampai Jumpa
        </h2>

        <p className="fade-up fade-delay-2 mt-3 text-[10px] tracking-[0.35em] text-[#697551]">
          DALAM KASIH DAN KEBAHAGIAAN
        </p>

        {/* COUPLE PHOTO */}
        <div className="fade-up fade-delay-2 relative w-[250px] h-[330px] md:w-[290px] md:h-[380px] mx-auto mt-12">

          {/* OUTER FRAME */}
          <div className="absolute inset-[-9px] rounded-t-[150px] rounded-b-[18px] border border-[#B67A7D]/60" />

          {/* INNER PHOTO */}
          <div className="relative w-full h-full rounded-t-[145px] rounded-b-[12px] overflow-hidden border-[5px] border-[#F4EFEA]/80 shadow-[0_15px_45px_rgba(70,35,55,0.16)]">
            <img
              src="/rizky-gresya/gallery%20(8).jpeg"
              alt="Rizky dan Gresya"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* PHOTO ORNAMENT */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center justify-center w-11 h-11 rounded-full bg-[#F4EFEA] border border-[#B67A7D]/40 shadow-sm">
            <span className="text-[#B67A7D] text-lg">♥</span>
          </div>

        </div>

        {/* THANK YOU MESSAGE */}
        <div className="fade-up fade-delay-3 mt-16 px-3">

          <p className="font-ltsip italic text-[20px] md:text-[23px] text-[#661321]">
            Terima Kasih
          </p>

          <p className="max-w-[370px] mx-auto mt-5 text-[12px] md:text-[13px] leading-[2.2] tracking-[0.015em] font-light text-[#665D5B]">
            Merupakan suatu kebahagiaan dan kehormatan
            bagi kami apabila Bapak/Ibu/Saudara/i berkenan
            hadir serta memberikan doa restu bagi perjalanan
            cinta dan kehidupan baru kami.
          </p>

        </div>

        {/* COUPLE NAMES */}
        <div className="fade-up fade-delay-4 mt-12">

          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="w-10 h-[1px] bg-[#B67A7D]/60" />
            <span className="text-[#B67A7D] text-xs">✦</span>
            <div className="w-10 h-[1px] bg-[#B67A7D]/60" />
          </div>

          <h3 className="font-ltsip italic text-[34px] md:text-[42px] tracking-[0.03em] text-[#661321]">
            Rizky &amp; Gresya
          </h3>

          <p className="mt-5 text-[10px] tracking-[0.35em] text-[#697551]">
            12 &amp; 20 DECEMBER 2026
          </p>

        </div>

      </div>

      {/* DUJEMARI BRAND FOOTER */}
      <div className="fade-up relative z-20 mt-20 text-center">

        <p className="text-[9px] tracking-[0.4em] text-[#665D5B]">
          CRAFTED WITH LOVE BY
        </p>

        <a
          href="https://www.duajemari.com"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center justify-center rounded-full border border-white/70 bg-white/40 backdrop-blur-xl shadow-[0_8px_30px_rgba(70,35,55,0.09)] px-10 py-4 transition duration-300 hover:bg-white/60 hover:-translate-y-1"
        >
          <span className="font-ltsip text-[17px] tracking-[0.12em] text-[#661321]">
            duajemari
          </span>
        </a>

        <p className="mt-4 text-[9px] tracking-[0.2em] text-[#697551]">
          A LITTLE STORY, MADE LAST FOREVER.
        </p>

      </div>

      {/* BOTTOM FLOWER GIF */}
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
