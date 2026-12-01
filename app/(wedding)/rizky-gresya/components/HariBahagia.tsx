
"use client"

import { useEffect, useRef } from "react"

const events = [
  {
    type: "PEMBERKATAN",
    day: "Sabtu",
    date: "12 Desember 2026",
    time: "16.00 – 18.00 WIB",
    location:
      "GPdI Kalipecabean, Perum Mentari Bumi Sejahtera, Jl. Arwana X Blok AH No. 4749",
    maps: "https://www.google.com/maps/search/?api=1&query=GPdI+Kalipecabean",
  },
  {
    type: "RESEPSI",
    day: "Minggu",
    date: "20 Desember 2026",
    time: "13.00 – Selesai",
    location:
      "Kediaman mempelai wanita, Ds. Dayu, Kec. Purwoasri, Kab. Kediri, RT 001 RW 002",
    maps: "https://www.google.com/maps/search/?api=1&query=Desa+Dayu+Purwoasri+Kediri",
  },
]

export default function HariBahagia() {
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
      className="relative w-full px-5 py-16 md:py-24 overflow-visible"
    >
      <div className="relative z-10 max-w-4xl mx-auto text-center">

        {/* LABEL */}
        <p className="fade-up fade-delay-1 text-[10px] tracking-[0.35em] text-[#697551] mb-4">
          SAVE THE DATE
        </p>

        {/* TITLE */}
        <h2 className="fade-up fade-delay-2 font-ltsip text-[24px] md:text-[30px] tracking-[0.08em] text-[#661321]">
          Hari Bahagia
        </h2>

        {/* DIVIDER */}
        <div className="fade-up fade-delay-3 relative w-36 h-[1px] mx-auto mt-5 mb-9 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B67A7D] to-transparent opacity-80" />
          <div className="absolute inset-0 animate-dividerShine bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
        </div>

        {/* SINGLE EVENT CARD */}
        <div className="fade-up fade-delay-4 relative max-w-3xl mx-auto rounded-[28px] bg-white/45 backdrop-blur-xl border border-white/75 shadow-[0_15px_45px_rgba(70,35,55,0.08)] px-6 py-9 md:px-10 md:py-12">

          <div className="grid grid-cols-1 md:grid-cols-2">

            {events.map((event, index) => (
              <div
                key={event.type}
                className={`
                  relative
                  px-2 py-5 md:px-7 md:py-4
                  ${index === 1 ? "border-t border-[#B67A7D]/40 md:border-t-0 md:border-l" : ""}
                  ${index === 1 ? "border-[#B67A7D]/40" : ""}
                `}
              >

                {/* ORNAMENT */}
                <div className="flex items-center justify-center gap-3 mb-5">
                  <span className="w-9 h-[1px] bg-[#B67A7D]/70" />
                  <span className="text-[#B67A7D] text-sm">✦</span>
                  <span className="w-9 h-[1px] bg-[#B67A7D]/70" />
                </div>

                {/* EVENT TYPE */}
                <p className="text-[10px] tracking-[0.3em] text-[#697551] mb-4">
                  {event.type}
                </p>

                {/* DAY */}
                <h3 className="font-ltsip text-[30px] md:text-[34px] tracking-wider text-[#661321]">
                  {event.day}
                </h3>

                {/* DATE */}
                <p className="text-[13px] md:text-[14px] text-[#51464A] mt-2">
                  {event.date}
                </p>

                {/* TIME */}
                <p className="text-[11px] tracking-[0.08em] text-[#697551] mt-2">
                  {event.time}
                </p>

                {/* LOCATION */}
                <div className="mt-7 mb-6">
                  <p className="text-[10px] tracking-[0.3em] text-[#697551] mb-3">
                    LOKASI
                  </p>

                  <p className="text-[12px] leading-[1.9] text-[#51464A] font-light">
                    {event.location}
                  </p>
                </div>

                {/* MAP BUTTON */}
                <a
                  href={event.maps}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center px-7 py-2.5 rounded-full bg-[#661321]/90 text-[#F4EFEA] border border-[#661321]/20 text-[10px] tracking-[0.25em] transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  LIHAT LOKASI
                </a>

              </div>
            ))}

          </div>
        </div>

        {/* CLOSING */}
        <p className="fade-up fade-delay-5 mt-9 text-[11px] md:text-[13px] tracking-[0.04em] text-[#697551] italic">
          Merupakan sukacita bagi kami apabila Anda berkenan hadir
          dan memberikan doa restu.
        </p>

      </div>
    </section>
  )
}
