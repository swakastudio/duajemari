
"use client"

import { useEffect, useRef, useState } from "react"

export default function MenghitungHari() {
  const sectionRef = useRef<HTMLElement>(null)
  const flowerRef = useRef<HTMLDivElement>(null)

  const [playFlower, setPlayFlower] = useState(false)
  const [flowerFinished, setFlowerFinished] = useState(false)

  // DURASI GIF DALAM MILIDETIK
  // Sesuaikan dengan durasi satu putaran GIF aslimu.
  const FLOWER_DURATION = 4000

  const targetDate = new Date("2026-12-12T16:00:00+07:00").getTime()

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  // COUNTDOWN
  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now()
      const distance = targetDate - now

      if (distance <= 0) {
        setTime({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        })
        return
      }

      setTime({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor(
          (distance % (1000 * 60 * 60)) / (1000 * 60)
        ),
        seconds: Math.floor(
          (distance % (1000 * 60)) / 1000
        ),
      })
    }

    updateCountdown()

    const timer = setInterval(updateCountdown, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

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

  // FLOWER GIF - TRIGGER ONCE WHEN APPROACHING SECTION
  useEffect(() => {
    const element = flowerRef.current
    if (!element || flowerFinished) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlayFlower(true)
          observer.disconnect()
        }
      },
      {
        rootMargin: "0px 0px 200px 0px",
        threshold: 0.1,
      }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [flowerFinished])

  // HIDE GIF AFTER ONE PLAYBACK DURATION
  useEffect(() => {
    if (!playFlower) return

    const timer = setTimeout(() => {
      setPlayFlower(false)
      setFlowerFinished(true)
    }, FLOWER_DURATION)

    return () => clearTimeout(timer)
  }, [playFlower])

  const countdownItems = [
    { label: "HARI", value: time.days },
    { label: "JAM", value: time.hours },
    { label: "MENIT", value: time.minutes },
    { label: "DETIK", value: time.seconds },
  ]

  return (
    <>
      <section
        ref={sectionRef}
        className="relative w-full bg-[#F4EFEA] px-6 py-14 md:py-20 overflow-hidden"
      >
        {/* FLOWER TRIGGER */}
        <div
          ref={flowerRef}
          className="absolute top-0 left-0 w-full h-1 pointer-events-none"
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center">

          {/* LABEL */}
          <p className="fade-up fade-delay-1 text-[10px] tracking-[0.35em] text-[#697551] mb-5">
            THE WEDDING DAY
          </p>

          {/* TITLE */}
          <h2 className="fade-up fade-delay-2 font-ltsip text-[23px] md:text-[30px] tracking-[0.08em] text-[#661321]">
            Menghitung Hari
          </h2>

          {/* DIVIDER */}
          <div className="fade-up fade-delay-3 relative w-32 h-[1px] mx-auto mt-5 mb-7 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B67A7D] to-transparent opacity-80" />
            <div className="absolute inset-0 animate-dividerShine bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
          </div>

          {/* DESCRIPTION */}
          <p className="fade-up fade-delay-4 text-[12px] md:text-[15px] leading-[2] tracking-[0.02em] text-[#51464A] font-light max-w-xl mx-auto">
            Dengan penuh syukur, kami menantikan hari istimewa
            saat dua hati dipersatukan dalam kasih dan janji
            di hadapan Tuhan.
          </p>

          {/* COUNTDOWN */}
          <div className="fade-up fade-delay-5 grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4 mt-9">

            {countdownItems.map((item) => (
              <div
                key={item.label}
                className="rounded-[18px] bg-white/70 border border-white/80 px-3 py-5 md:py-6 shadow-[0_8px_25px_rgba(70,35,55,0.05)]"
              >
                <p className="font-ltsip text-[27px] md:text-[34px] text-[#661321] tabular-nums">
                  {String(item.value).padStart(2, "0")}
                </p>

                <p className="text-[9px] md:text-[10px] tracking-[0.3em] text-[#697551] mt-2">
                  {item.label}
                </p>
              </div>
            ))}

          </div>

          {/* DATE */}
          <p className="fade-up fade-delay-6 mt-8 text-[10px] md:text-[12px] tracking-[0.3em] text-[#697551]">
            12 DESEMBER 2026
          </p>

          {/* ORNAMENT */}
          <div className="fade-up fade-delay-7 flex items-center justify-center gap-4 mt-5">
            <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
            <span className="text-[#B67A7D] text-base">✦</span>
            <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
          </div>

        </div>
      </section>

      {/* FULLSCREEN FLOWER OVERLAY */}
      {playFlower && (
        <div className="fixed inset-0 z-[9999] w-screen h-[100dvh] pointer-events-none">
          <img
            src="/rizky-gresya/flower-spin.gif"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </>
  )
}
