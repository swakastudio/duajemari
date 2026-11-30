
"use client"

export default function Ayat() {
  return (
    <section className="w-full bg-[#F4EFEA]">
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">

        {/* LABEL */}
        <p className="
          text-[10px]
          md:text-[12px]
          tracking-[0.35em]
          text-[#697551]
          mb-10
        ">
          HOLY BIBLE
        </p>

        {/* JUDUL */}
        <h2 className="
          font-ltsip
          text-2xl
          md:text-3xl
          tracking-wider
          text-[#661321]
          mb-10
        ">
          Firman Tuhan
        </h2>

        {/* AYAT */}
        <p className="
          text-[13px]
          md:text-[16px]
          leading-[2.25]
          tracking-[0.02em]
          text-[#51464A]
          font-light
        ">
          Kasih itu sabar; kasih itu murah hati.
          Ia tidak cemburu. Ia tidak memegahkan diri
          dan tidak sombong. Ia tidak melakukan yang
          tidak sopan dan tidak mencari keuntungan
          diri sendiri.
        </p>

        {/* SOURCE */}
        <p className="
          mt-12
          text-[10px]
          md:text-[12px]
          tracking-[0.35em]
          text-[#697551]
        ">
          1 KORINTUS 13:4–5
        </p>

        {/* ORNAMENT */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className="w-12 h-[1px] bg-[#B67A7D]/70" />
          <span className="text-[#B67A7D] text-lg">✦</span>
          <span className="w-12 h-[1px] bg-[#B67A7D]/70" />
        </div>

      </div>
    </section>
  )
}
