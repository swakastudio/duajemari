
"use client"

export default function Ayat() {
  return (
    <section className="relative w-full bg-[#F4EFEA] px-6 py-12 md:py-20 overflow-hidden">

      <div className="max-w-xl mx-auto text-center">

        {/* LABEL */}
        <p className="rg-fade-up text-[10px] md:text-[12px] tracking-[0.35em] text-[#697551] mb-5">
          HOLY BIBLE
        </p>

        {/* JUDUL */}
        <h2 className="rg-fade-up rg-delay-1 font-ltsip text-2xl md:text-3xl tracking-wider text-[#661321] mb-5">
          Firman Tuhan
        </h2>

        {/* AYAT */}
        <p className="rg-fade-up rg-delay-2 text-[13px] md:text-[15px] leading-[1.9] tracking-[0.01em] text-[#51464A] font-light">
          Kasih itu sabar; kasih itu murah hati.
          Ia tidak cemburu. Ia tidak memegahkan diri
          dan tidak sombong. Ia tidak melakukan yang
          tidak sopan dan tidak mencari keuntungan
          diri sendiri.
        </p>

        {/* SUMBER AYAT */}
        <p className="rg-fade-up rg-delay-3 mt-6 text-[10px] md:text-[11px] tracking-[0.35em] text-[#697551]">
          1 KORINTUS 13:4–5
        </p>

        {/* ORNAMEN */}
        <div className="rg-fade-up rg-delay-4 flex items-center justify-center gap-4 mt-5">
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
          <span className="text-[#B67A7D] text-base">✦</span>
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
        </div>

      </div>
    </section>
  )
}
