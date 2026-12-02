
"use client"

import { useEffect, useRef } from "react"

export default function LoveStory() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("show")
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="love-story relative w-full bg-[#F4EFEA] px-6 py-8 md:py-12"
    >
      <div className="max-w-lg mx-auto text-center">

        <h2 className="font-ltsip text-[27px] md:text-[34px] text-[#661321] mb-6">
          Love Story
        </h2>

        <img
          src="/rizky-gresya/love-story.jpeg"
          alt="Rizky dan Gresya"
          className="w-[220px] h-[220px] md:w-[280px] md:h-[280px] mx-auto rounded-2xl object-cover shadow-lg"
        />

        <p className="mt-7 text-[13px] md:text-[14px] leading-[2] text-[#51464A] font-light">
          Berawal dari pertemuan sederhana di media sosial, dua hati dengan keyakinan
          yang berbeda dipertemukan tanpa pernah direncanakan. Perjalanan cinta kami
          tidak selalu mudah, penuh perbedaan, perjuangan, dan doa. Hingga akhirnya,
          cinta membawa kami pada satu pilihan dan keyakinan yang sama. Kini,
          bukan lagi tentang dua agama yang berbeda, melainkan dua hati
          yang siap melangkah bersama dalam satu iman,
          satu cinta, dan satu tujuan selamanya. ❤️
        </p>

        <p className="font-ltsip italic text-[20px] text-[#B67A7D] mt-6">
          Rizky & Gresya
        </p>

      </div>

      <style jsx>{`
        .love-story > div {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 1s ease, transform 1s ease;
        }

        .love-story.show > div {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  )
}
