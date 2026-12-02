
"use client"

export default function BrideGroom() {
  return (
    <section className="relative w-full px-5 py-16 mt-8 overflow-hidden">
      <div className="max-w-xl mx-auto">
        {/* GLASS CARD */}
        <div className={`
          relative z-10
          text-center
          px-7 py-12 md:px-10 md:py-16
          rounded-[36px]
          bg-white/45
          backdrop-blur-xl
          border border-white/60
          shadow-[0_20px_70px_rgba(80,50,70,0.12)]
        `}>
          {/* TITLE */}
          <h2 className={`
            rg-fade-up
            font-ltsip
            text-[25px] md:text-[38px]
            tracking-[0.12em]
            text-[#661321]
          `}>
            MEMPELAI
          </h2>
          
          {/* DIVIDER */}
          <div className="relative w-32 h-[2px] mx-auto mt-6 mb-9 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B67A7D] to-transparent" />
            <div className="absolute inset-0 animate-dividerShine bg-gradient-to-r from-transparent via-white to-transparent" />
          </div>

          {/* INTRODUCTION */}
          <p className={`
            rg-fade-up rg-delay-1
            text-[12px] md:text-[15px]
            leading-[2.2]
            tracking-[0.02em]
            text-[#51464A]
            font-light
          `}>
            Tanpa mengurangi rasa hormat, kami mengundang
            Bapak/Ibu/Saudara/i untuk menghadiri
            acara pernikahan kami.
          </p>

          {/* GROOM */}
          <div className="mt-12">
            <img
              src="/rizky-gresya/mempelai-pria.png"
              alt="Rizky Prayogi Pribadi"
              className={`
                rg-fade-up
                mx-auto
                w-[230px] md:w-[270px]
                h-auto
                object-contain
                animate-photoFloat
              `}
            />

            <h3 className={`
              rg-fade-up rg-delay-2
              font-royalti
              text-[40px] md:text-[38px]
              leading-[1.2]
              text-[#661321]
              mt-5
            `}>
              Rizky Prayogi Pribadi
            </h3>

            <p className={`
              rg-fade-up rg-delay-3
              text-[12px] md:text-[14px]
              leading-[2.1]
              text-[#51464A]
              font-light
              mt-4
            `}>
              Putra dari
              <br />
              Bapak Suparlan
              <br />
              & Ibu Suharti (Almarhumah)
            </p>

            <a
              href="https://instagram.com/rizkyprayogip"
              target="_blank"
              rel="noreferrer"
              className={`
                rg-fade-up rg-delay-4
                mt-5 inline-flex items-center gap-2
                px-4 py-2
                rounded-full
                border border-[#B67A7D]/50
                bg-white/60
                text-[#661321]
                text-[11px]
                transition hover:scale-105
              `}
            >
              <span>◎</span>
              @rizkyprayogip
            </a>
          </div>
          
{/* SEPARATOR WITH FLOWER */}
<div className={`
  relative
  flex items-center justify-center
  my-14
  min-h-[180px]
  overflow-visible
`}>

  {/* FLOWER LEFT */}
  <img
    src="/rizky-gresya/flower-right.gif"
    alt=""
    aria-hidden="true"
    className={`
      absolute
      left-[-55px]
      top-1/2
      -translate-y-1/2
      w-[200px]
      md:w-[260px]
      scale-x-[-1]
      pointer-events-none
      z-30
    `}
  />

  {/* CENTER SEPARATOR */}
  <div className="relative z-10 flex items-center justify-center gap-4">
    <span className="w-10 md:w-14 h-[1px] bg-[#B67A7D]/60" />
    <span className="font-royalti text-[48px] text-[#B67A7D]">
      &
    </span>
    <span className="w-10 md:w-14 h-[1px] bg-[#B67A7D]/60" />
  </div>

  {/* FLOWER RIGHT */}
  <img
    src="/rizky-gresya/flower-right.gif"
    alt=""
    aria-hidden="true"
    className={`
      absolute
      right-[-55px]
      top-1/2
      -translate-y-1/2
      w-[200px]
      md:w-[260px]
      pointer-events-none
      z-30
    `}
  />

</div>

          {/* BRIDE */}
          <div>
            <img
              src="/rizky-gresya/mempelai-wanita.png"
              alt="Gresya Erly Yudiawati"
              className={`
                rg-fade-up
                mx-auto
                w-[230px] md:w-[270px]
                h-auto
                object-contain
                animate-photoFloat
              `}
            />

            <h3 className={`
              rg-fade-up rg-delay-2
              font-royalti
              text-[40px] md:text-[38px]
              leading-[1.2]
              text-[#661321]
              mt-5
            `}>
              Gresya Erly Yudiawati
            </h3>

            <p className={`
              rg-fade-up rg-delay-3
              text-[12px] md:text-[14px]
              leading-[2.1]
              text-[#51464A]
              font-light
              mt-4
            `}>
              Putri dari
              <br />
              Bapak Edy Wahyudi
              <br />
              & Ibu Indah Pancawati
            </p>

            <a
              href="https://instagram.com/gresyaerly_"
              target="_blank"
              rel="noreferrer"
              className={`
                rg-fade-up rg-delay-4
                mt-5 inline-flex items-center gap-2
                px-4 py-2
                rounded-full
                border border-[#B67A7D]/50
                bg-white/60
                text-[#661321]
                text-[11px]
                transition hover:scale-105
              `}
            >
              <span>◎</span>
              @gresyaerly_
            </a>
          </div>
        </div>
      </div>

      {/* FADE UP ANIMATION */}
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
