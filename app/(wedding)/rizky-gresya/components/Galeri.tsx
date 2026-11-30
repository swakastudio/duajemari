
"use client"

import { useEffect, useRef, useState } from "react"

const images = [
  "/rizky-gresya/gallery%20(1).jpeg",
  "/rizky-gresya/gallery%20(2).jpeg",
  "/rizky-gresya/gallery%20(3).jpeg",
  "/rizky-gresya/gallery%20(4).jpeg",
  "/rizky-gresya/gallery%20(5).jpeg",
  "/rizky-gresya/gallery%20(6).jpeg",
  "/rizky-gresya/gallery%20(7).jpeg",
  "/rizky-gresya/gallery%20(8).jpeg",
]

export default function Galeri() {
  const [current, setCurrent] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  // AUTO SLIDE
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  // FADE UP ON SCROLL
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
      className="relative w-full px-5 py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center">

        {/* LABEL */}
        <p className="fade-up fade-delay-1 text-[10px] tracking-[0.35em] text-[#697551] mb-4">
          OUR MEMORIES
        </p>

        {/* TITLE */}
        <h2 className="fade-up fade-delay-2 font-ltsip text-[25px] md:text-[32px] tracking-[0.08em] text-[#661321]">
          Galeri
        </h2>

        {/* DIVIDER */}
        <div className="fade-up fade-delay-3 relative w-32 h-[1px] mx-auto mt-5 mb-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B67A7D] to-transparent opacity-80" />
          <div className="absolute inset-0 animate-dividerShine bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
        </div>

        {/* DESCRIPTION */}
        <p className="fade-up fade-delay-4 text-[12px] md:text-[14px] leading-[2] text-[#51464A] font-light mb-9">
          Setiap momen memiliki cerita, dan setiap cerita
          menjadi bagian dari perjalanan kami.
        </p>

        {/* MAIN IMAGE */}
        <div className="fade-up fade-delay-5 relative w-full max-w-[430px] mx-auto">

          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#E8DFD9] shadow-[0_18px_50px_rgba(70,35,55,0.14)]">

            {images.map((img, index) => (
              <img
                key={img}
                src={img}
                alt={`Galeri Rizky dan Gresya ${index + 1}`}
                loading={index === 0 ? "eager" : "lazy"}
                className={`
                  absolute inset-0 w-full h-full object-cover
                  transition-opacity duration-1000 ease-in-out
                  ${current === index ? "opacity-100" : "opacity-0"}
                `}
              />
            ))}

            {/* IMAGE COUNTER */}
            <div className="absolute bottom-4 right-4 z-10 rounded-full bg-black/30 backdrop-blur-md px-3 py-1.5 text-white text-[10px] tracking-[0.15em]">
              {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </div>

          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-3 justify-start md:justify-center overflow-x-auto py-5 px-1 scrollbar-hide">

            {images.map((img, index) => (
              <button
                key={img}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Lihat foto ${index + 1}`}
                aria-pressed={current === index}
                className={`
                  relative flex-none w-[55px] h-[70px] md:w-[64px] md:h-[82px]
                  overflow-hidden rounded-xl transition-all duration-500
                  ${current === index
                    ? "ring-2 ring-[#661321] ring-offset-2 ring-offset-[#F4EFEA] opacity-100 scale-105"
                    : "opacity-55 hover:opacity-100"
                  }
                `}
              >
                <img
                  src={img}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}

          </div>

        </div>

        {/* CLOSING */}
        <p className="fade-up fade-delay-6 text-[10px] tracking-[0.3em] text-[#697551] mt-5">
          RIZKY & GRESYA
        </p>

        <div className="fade-up fade-delay-7 flex items-center justify-center gap-4 mt-5">
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
          <span className="text-[#B67A7D] text-base">✦</span>
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
        </div>

      </div>
    </section>
  )
}
