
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
   
<section className="relative w-full bg-[#F4EFEA] px-6 py-16">
  <div className="mx-auto max-w-xl text-center">

    <h2 className="mb-10 font-serif text-[36px] tracking-[0.06em] text-[#661321]">
      Love Story
    </h2>

    <img
      src="/rizky-gresya/love-story.jpeg"
      alt="Rizky dan Gresya"
      className="mx-auto mb-10 h-[250px] w-[250px] rounded-2xl object-cover shadow-lg"
    />

    <div className="mx-auto max-w-[340px] space-y-5 text-center text-[14px] font-light leading-[1.9] tracking-[0.01em] text-[#665D5B]">

      <p>
        Berawal dari pertemuan sederhana di media sosial,
        dua hati dengan keyakinan yang berbeda dipertemukan
        tanpa pernah direncanakan.
      </p>

      <p>
        Perjalanan cinta kami tidak selalu mudah, penuh
        perbedaan, perjuangan, dan doa. Hingga akhirnya,
        cinta membawa kami pada satu pilihan dan keyakinan
        yang sama.
      </p>

      <p>
        Kini, bukan lagi tentang dua agama yang berbeda,
        melainkan dua hati yang siap melangkah bersama
        dalam satu iman, satu cinta, dan satu tujuan
        selamanya. ❤️
      </p>

    </div>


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
