
"use client"

export default function VideoSection() {
  return (
    <section className="relative w-full px-6 py-20 md:py-28">

      {/* SECTION HEADING */}
      <div className="text-center mb-10">
        <p className="text-[9px] tracking-[0.4em] text-[#697551] mb-4">
          OUR LITTLE MOMENT
        </p>

        <h2
          className="text-[42px] md:text-[52px] text-[#661321]"
          style={{ fontFamily: "ClassiqueScript" }}
        >
          A Moving Memory
        </h2>

        <p className="mt-3 text-[10px] tracking-[0.15em] text-[#661321]/65">
          A beautiful moment to remember
        </p>
      </div>

      {/* VIDEO CONTAINER */}
      <div className="mx-auto w-full max-w-[340px]">

        <div className="
          overflow-hidden
          rounded-[22px]
          border border-[#B67A7D]/40
          bg-white/70
          p-[6px]
          shadow-[0_15px_45px_rgba(102,19,33,0.12)]
        ">

          <video
            controls
            muted
            playsInline
            preload="metadata"
            className="
              block
              w-full
              aspect-[9/16]
              rounded-[17px]
              object-contain
              bg-black
            "
          >
            <source
              src="https://cbyxqboicllitkgnurek.supabase.co/storage/v1/object/public/wedding-assets/wedding-video.mp4"
              type="video/mp4"
            />

            Browser Anda tidak mendukung pemutaran video.
          </video>

        </div>

        {/* DECORATIVE FOOTER */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <span className="w-8 h-px bg-[#B67A7D]/60" />
          <span className="text-[#B67A7D] text-xs">✦</span>
          <span className="w-8 h-px bg-[#B67A7D]/60" />
        </div>

      </div>

    </section>
  )
}
