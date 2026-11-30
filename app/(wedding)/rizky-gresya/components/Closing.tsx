
"use client"

import { useEffect, useRef } from "react"

export default function Closing() {
  const sectionRef = useRef<HTMLElement>(null)

  // FADE UP ON SCROLL
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const elements = section.querySelectorAll(".closing-reveal")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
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
      className="relative w-full px-5 py-16 md:py-24 text-center overflow-hidden"
    >

      <div className="mx-auto max-w-3xl rounded-[30px] border border-white/70 bg-white/45 px-6 py-12 md:px-10 md:py-16 backdrop-blur-xl shadow-[0_15px_50px_rgba(70,35,55,0.08)]">

        {/* FOTO MEMPELAI */}
        <div className="closing-reveal mb-9 flex justify-center">

          <div className="relative">

            <img
              src="/rizky-gresya/gallery%20(8).jpeg"
              alt="Rizky dan Gresya"
              loading="lazy"
              className="w-[170px] h-[220px] md:w-[200px] md:h-[260px] object-cover object-center rounded-[24px] border border-white/80 shadow-[0_15px_40px_rgba(70,35,55,0.15)]"
            />

          </div>

        </div>

        {/* CLOSING TEXT */}
        <p className="closing-reveal closing-delay-1 text-[12px] md:text-[14px] leading-[2.2] tracking-[0.02em] text-[#51464A] font-light max-w-xl mx-auto">

          Berawal dari pertemuan sederhana di media sosial, dua hati dengan keyakinan yang berbeda dipertemukan
          tanpa pernah direncanakan. Perjalanan cinta kami tidak selalu mudah, penuh perbedaan, perjuangan, dan doa.
          Hingga akhirnya, cinta membawa kami pada satu pilihan dan keyakinan yang sama. Kini,
          bukan lagi tentang dua agama yang berbeda, melainkan dua hati yang siap melangkah bersama dalam satu iman,
          satu cinta, dan satu tujuan selamanya. ❤️

        </p>

        {/* DIVIDER */}
        <div className="closing-reveal closing-delay-2 flex items-center justify-center gap-4 my-8">

          <span className="w-14 h-[1px] bg-[#B67A7D]/70" />

          <span className="text-[#B67A7D] text-base">✦</span>

          <span className="w-14 h-[1px] bg-[#B67A7D]/70" />

        </div>

        {/* THANK YOU */}
        <p className="closing-reveal closing-delay-3 text-[11px] md:text-[12px] tracking-[0.25em] text-[#697551] mb-4">
          TERIMA KASIH
        </p>

        {/* NAMA MEMPELAI */}
        <h3 className="closing-reveal closing-delay-4 font-royalti text-[38px] md:text-[48px] text-[#661321] tracking-normal">

          Rizky

          <span className="mx-3 text-[24px] md:text-[30px] text-[#B67A7D]">
            &
          </span>

          Gresya

        </h3>

        {/* DATE */}
        <p className="closing-reveal closing-delay-5 mt-4 text-[11px] md:text-[12px] tracking-[0.3em] text-[#697551]">
          12 • 12 • 2026
        </p>

        {/* ORNAMENT */}
        <div className="closing-reveal closing-delay-6 flex items-center justify-center gap-3 mt-8">
          <span className="w-8 h-[1px] bg-[#B67A7D]/50" />
          <span className="text-[#B67A7D] text-xs">✦</span>
          <span className="w-8 h-[1px] bg-[#B67A7D]/50" />
        </div>

      </div>

      {/* LOCAL ANIMATION */}
      <style jsx>{`
        .closing-reveal {
          opacity: 0;
          transform: translateY(25px);
          transition:
            opacity 0.9s ease,
            transform 0.9s ease;
        }

        .closing-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .closing-delay-1 { transition-delay: 0.15s; }
        .closing-delay-2 { transition-delay: 0.25s; }
        .closing-delay-3 { transition-delay: 0.35s; }
        .closing-delay-4 { transition-delay: 0.45s; }
        .closing-delay-5 { transition-delay: 0.55s; }
        .closing-delay-6 { transition-delay: 0.65s; }
      `}</style>

    </section>
  )
}
