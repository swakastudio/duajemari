
"use client"

import { useEffect, useRef } from "react"

export default function Ayat() {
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
      {
        threshold: 0.15,
      }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#F4EFEA] px-6 pt-12 pb-3 md:pt-20 md:pb-5 overflow-hidden"
    >
      <div className="max-w-xl mx-auto text-center">

        {/* TITLE */}
        <h2 className="fade-up fade-delay-2 font-ltsip text-2xl md:text-3xl tracking-wider text-[#661321] mb-5">
          Firman Tuhan
        </h2>

        {/* VERSE */}
        <p className="fade-up fade-delay-3 text-[13px] md:text-[15px] leading-[1.9] tracking-[0.01em] text-[#51464A] font-light">
          Demikianlah mereka bukan lagi dua, melainkan satu.
          Karena itu, apa yang telah dipersatukan Allah,
          tidak boleh diceraikan manusia.
        </p>

        {/* VERSE REFERENCE */}
        <p className="fade-up fade-delay-4 mt-6 text-[10px] md:text-[11px] tracking-[0.35em] text-[#697551]">
          MATIUS 19 : 6
        </p>

        {/* DIVIDER */}
        <div className="relative w-32 h-[2px] mx-auto mt-6 mb-2 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B67A7D] to-transparent" />
          <div className="absolute inset-0 animate-dividerShine bg-gradient-to-r from-transparent via-white to-transparent" />
        </div>

      </div>
    </section>
  )
}
