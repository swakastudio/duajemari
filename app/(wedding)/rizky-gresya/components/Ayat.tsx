
"use client"

export default function Ayat() {
  return (
    <section className="relative w-full bg-[#F4EFEA] px-6 py-20 md:py-28 overflow-hidden">

      <div className="max-w-2xl mx-auto text-center">

        {/* LABEL */}
        <p className="rg-fade-up text-[10px] md:text-[12px] tracking-[0.35em] text-[#697551] mb-8">
          HOLY BIBLE
        </p>

        {/* JUDUL */}
        <h2 className="rg-fade-up rg-delay-1 font-ltsip text-2xl md:text-3xl tracking-wider text-[#661321] mb-8">
          Firman Tuhan
        </h2>

        {/* AYAT */}
        <p className="rg-fade-up rg-delay-2 text-[13px] md:text-[16px] leading-[2.25] tracking-[0.02em] text-[#51464A] font-light">
          Kasih itu sabar; kasih itu murah hati.
          Ia tidak cemburu. Ia tidak memegahkan diri
          dan tidak sombong. Ia tidak melakukan yang
          tidak sopan dan tidak mencari keuntungan
          diri sendiri.
        </p>

        {/* SUMBER AYAT */}
        <p className="rg-fade-up rg-delay-3 mt-10 text-[10px] md:text-[12px] tracking-[0.35em] text-[#697551]">
          1 KORINTUS 13:4–5
        </p>

        {/* ORNAMEN */}
        <div className="rg-fade-up rg-delay-4 flex items-center justify-center gap-4 mt-8">
          <span className="w-12 h-[1px] bg-[#B67A7D]/70" />
          <span className="text-[#B67A7D] text-lg">✦</span>
          <span className="w-12 h-[1px] bg-[#B67A7D]/70" />
        </div>

      </div>

      <style jsx>{`
        @keyframes rgFadeUp {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .rg-fade-up {
          opacity: 0;
          animation: rgFadeUp 1s ease-out forwards;
        }

        .rg-delay-1 { animation-delay: 0.2s; }
        .rg-delay-2 { animation-delay: 0.4s; }
        .rg-delay-3 { animation-delay: 0.6s; }
        .rg-delay-4 { animation-delay: 0.8s; }
      `}</style>

    </section>
  )
}
