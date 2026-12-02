
"use client"

import { useEffect, useRef } from "react"

export default function LoveStory() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const elements = section.querySelectorAll(".love-fade")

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
      className="relative w-full bg-[#F4EFEA] px-6 pt-5 pb-16 md:pt-8 md:pb-20 overflow-hidden"
    >
      <div className="max-w-2xl mx-auto">

        {/* LABEL */}
        <p className="love-fade text-center text-[10px] tracking-[0.4em] text-[#697551] mb-4">
          OUR JOURNEY
        </p>

        {/* TITLE */}
        <h2 className="love-fade font-ltsip text-center text-[30px] md:text-[38px] text-[#661321] tracking-wide">
          Love Story
        </h2>

        {/* ORNAMENT */}
        <div className="love-fade flex items-center justify-center gap-4 mt-5 mb-9">
          <span className="w-12 h-[1px] bg-[#B67A7D]/70" />
          <span className="text-[#B67A7D]">✦</span>
          <span className="w-12 h-[1px] bg-[#B67A7D]/70" />
        </div>

        {/* COUPLE PHOTO */}
        <div className="love-fade relative w-full overflow-hidden rounded-[24px] shadow-[0_18px_50px_rgba(70,35,55,0.15)]">
          <img
            src="/rizky-gresya/love-story.jpeg"
            alt="Rizky dan Gresya"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* STORY */}
        <div className="text-center mt-10 md:mt-14">

          <p className="love-fade text-[13px] md:text-[15px] leading-[2.2] tracking-[0.015em] text-[#51464A] font-light">
            Berawal dari pertemuan sederhana di media sosial,
            dua hati dengan keyakinan yang berbeda dipertemukan
            tanpa pernah direncanakan.
          </p>

          <p className="love-fade text-[13px] md:text-[15px] leading-[2.2] tracking-[0.015em] text-[#51464A] font-light mt-6">
            Perjalanan cinta kami tidak selalu mudah, penuh
            perbedaan, perjuangan, dan doa. Hingga akhirnya,
            cinta membawa kami pada satu pilihan dan keyakinan
            yang sama.
          </p>

          <p className="love-fade text-[13px] md:text-[15px] leading-[2.2] tracking-[0.015em] text-[#51464A] font-light mt-6">
            Kini, bukan lagi tentang dua agama yang berbeda,
            melainkan dua hati yang siap melangkah bersama
            dalam satu iman, satu cinta, dan satu tujuan
            selamanya. ❤️
          </p>

        </div>

        {/* CLOSING ORNAMENT */}
        <div className="love-fade flex items-center justify-center gap-4 mt-10">
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
          <span className="font-ltsip text-2xl text-[#B67A7D]">&</span>
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
        </div>

      </div>

      <style jsx>{`
        .love-fade {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 1s ease, transform 1s ease;
        }

        .love-fade.show {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  )
}
