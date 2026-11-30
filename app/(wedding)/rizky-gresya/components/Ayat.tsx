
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
      className="relative w-full bg-[#F4EFEA] px-6 py-12 md:py-20 overflow-hidden"
    >
      <div className="max-w-xl mx-auto text-center">

        <p className="fade-up fade-delay-1 text-[10px] tracking-[0.35em] text-[#697551] mb-5">
          HOLY BIBLE
        </p>

        <h2 className="fade-up fade-delay-2 font-ltsip text-2xl md:text-3xl tracking-wider text-[#661321] mb-5">
          Firman Tuhan
        </h2>

        <p className="fade-up fade-delay-3 text-[13px] md:text-[15px] leading-[1.9] tracking-[0.01em] text-[#51464A] font-light">
          Kasih itu sabar; kasih itu murah hati.
          Ia tidak cemburu. Ia tidak memegahkan diri
          dan tidak sombong. Ia tidak melakukan yang
          tidak sopan dan tidak mencari keuntungan
          diri sendiri.
        </p>

        <p className="fade-up fade-delay-4 mt-6 text-[10px] md:text-[11px] tracking-[0.35em] text-[#697551]">
          1 KORINTUS 13:4–5
        </p>

        <div className="fade-up fade-delay-5 flex items-center justify-center gap-4 mt-5">
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
          <span className="text-[#B67A7D] text-base">✦</span>
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
        </div>

      </div>
    </section>
  )
}
