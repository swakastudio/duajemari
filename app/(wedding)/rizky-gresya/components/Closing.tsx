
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
      className="w-full bg-[#F4EFEA] px-6 py-20 md:py-28"
    >
      <div className="max-w-xl mx-auto text-center">

        {/* PHOTO */}
        <img
          src="/rizky-gresya/gallery%20(8).jpeg"
          alt="Rizky dan Gresya"
          className="fade-up w-full max-w-[300px] aspect-[4/5] mx-auto rounded-2xl object-cover shadow-lg"
        />

        {/* THANK YOU */}
        <h2 className="fade-up fade-delay-2 mt-10 font-ltsip text-[30px] md:text-[36px] tracking-[0.06em] text-[#661321]">
          Terima Kasih
        </h2>

        <p className="fade-up fade-delay-3 mt-5 max-w-[340px] mx-auto text-[13px] leading-[2] font-light text-[#665D5B]">
          Merupakan suatu kebahagiaan bagi kami apabila
          Bapak/Ibu/Saudara/i berkenan hadir dan memberikan
          doa restu untuk pernikahan kami.
        </p>

        {/* NAMES */}
        <p className="fade-up fade-delay-4 mt-9 font-ltsip text-[28px] md:text-[32px] italic tracking-[0.04em] text-[#B67A7D]">
          Rizky &amp; Gresya
        </p>

        <p className="fade-up fade-delay-4 mt-3 text-[9px] tracking-[0.35em] text-[#697551]">
          12 &amp; 20 DESEMBER 2026
        </p>

      </div>
    </section>
  )
}
