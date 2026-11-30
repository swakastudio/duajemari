
"use client"

import { supabase } from "../../../../lib/supabase"
import { useState, useEffect, useRef, type FormEvent } from "react"

type Wish = {
  id?: string
  name: string
  message: string
  attendance: string
  wedding_slug: string
  created_at?: string
}

export default function GuestWish({ slug }: { slug: string }) {
  const [name, setName] = useState("")
  const [message, setMessage] = useState("")
  const [attendance, setAttendance] = useState("Hadir")

  const [wishes, setWishes] = useState<Wish[]>([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  const sectionRef = useRef<HTMLElement>(null)

  // FETCH WISHES
  const fetchWishes = async () => {
    const { data, error } = await supabase
      .from("wishes")
      .select("*")
      .eq("wedding_slug", slug)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("FETCH WISHES ERROR:", error)
      setErrorMsg("Ucapan belum dapat dimuat. Silakan coba lagi.")
      setFetching(false)
      return
    }

    if (data) {
      setWishes(data as Wish[])
    }

    setFetching(false)
  }

  // INITIAL FETCH & REALTIME
  useEffect(() => {
    fetchWishes()

    const channel = supabase
      .channel(`wishes-${slug}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "wishes",
          filter: `wedding_slug=eq.${slug}`,
        },
        (payload) => {
          const newWish = payload.new as Wish

          setWishes((prev) => {
            if (prev.some((wish) => wish.id === newWish.id)) {
              return prev
            }

            return [newWish, ...prev]
          })
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [slug])

  // FADE UP ON SCROLL
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const elements = section.querySelectorAll(".wish-reveal")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  // SUBMIT WISH
  const submitWish = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setErrorMsg("")
    setSuccessMsg("")

    if (name.trim().length < 2) {
      setErrorMsg("Nama minimal 2 karakter.")
      return
    }

    if (message.trim().length < 5) {
      setErrorMsg("Ucapan minimal 5 karakter.")
      return
    }

    setLoading(true)

    const { error } = await supabase
      .from("wishes")
      .insert([
        {
          name: name.trim(),
          message: message.trim(),
          attendance,
          wedding_slug: slug,
        },
      ])

    setLoading(false)

    if (error) {
      console.error("INSERT WISH ERROR:", error)
      setErrorMsg("Ucapan gagal dikirim. Silakan coba kembali.")
      return
    }

    setName("")
    setMessage("")
    setAttendance("Hadir")
    setSuccessMsg("Terima kasih atas ucapan dan doa terbaiknya!")

    // Bersihkan pesan sukses setelah beberapa detik
    setTimeout(() => setSuccessMsg(""), 4000)
  }

  // COUNTER
  const hadirCount = wishes.filter(
    (wish) => wish.attendance === "Hadir"
  ).length

  const tidakCount = wishes.filter(
    (wish) => wish.attendance === "Tidak Hadir"
  ).length

  // INITIAL
  const getInitial = (value: string) =>
    value.trim().charAt(0).toUpperCase()

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-5 py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-10">

          <p className="wish-reveal text-[10px] tracking-[0.35em] text-[#697551] mb-4">
            WARM WISHES
          </p>

          <h2 className="wish-reveal font-ltsip text-[24px] md:text-[30px] tracking-[0.08em] text-[#661321]">
            Ucapan & Doa
          </h2>

          <div className="wish-reveal relative w-32 h-[1px] mx-auto mt-5 mb-7 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B67A7D] to-transparent opacity-80" />
            <div className="absolute inset-0 animate-dividerShine bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
          </div>

          <p className="wish-reveal text-[12px] md:text-[14px] leading-[2] text-[#51464A] font-light max-w-md mx-auto">
            Kehadiran dan doa restu Anda merupakan kebahagiaan
            tersendiri bagi kami. Tinggalkan pesan dan doa terbaik
            untuk perjalanan baru kami.
          </p>

        </div>

        {/* RSVP COUNTER */}
        <div className="wish-reveal flex justify-center gap-4 md:gap-6 mb-10">

          <div className="min-w-[125px] bg-white/50 backdrop-blur-md border border-white/70 rounded-2xl px-6 py-5 text-center shadow-sm">
            <p className="text-2xl font-semibold text-[#697551]">
              {hadirCount}
            </p>
            <p className="text-[10px] tracking-[0.2em] text-[#697551] mt-1">
              HADIR
            </p>
          </div>

          <div className="min-w-[125px] bg-white/50 backdrop-blur-md border border-white/70 rounded-2xl px-6 py-5 text-center shadow-sm">
            <p className="text-2xl font-semibold text-[#B67A7D]">
              {tidakCount}
            </p>
            <p className="text-[10px] tracking-[0.15em] text-[#B67A7D] mt-1">
              TIDAK HADIR
            </p>
          </div>

        </div>

        {/* FORM */}
        <form
          onSubmit={submitWish}
          className="wish-reveal max-w-xl mx-auto mb-12 bg-white/50 backdrop-blur-xl border border-white/70 rounded-[26px] p-5 md:p-8 space-y-4 shadow-[0_15px_45px_rgba(70,35,55,0.07)]"
        >

          <div>
            <label className="block text-[10px] tracking-[0.15em] text-[#697551] mb-2">
              NAMA ANDA
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tuliskan nama Anda"
              maxLength={100}
              className="w-full bg-white/65 border border-[#ADACBA]/40 rounded-xl px-4 py-3 text-sm text-[#51464A] outline-none focus:border-[#B67A7D] transition"
            />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.15em] text-[#697551] mb-2">
              UCAPAN & DOA
            </label>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tuliskan ucapan dan doa terbaik..."
              maxLength={1000}
              rows={4}
              className="w-full bg-white/65 border border-[#ADACBA]/40 rounded-xl px-4 py-3 text-sm text-[#51464A] outline-none focus:border-[#B67A7D] transition resize-none"
            />
          </div>

          <div>
            <label className="block text-[10px] tracking-[0.15em] text-[#697551] mb-2">
              KONFIRMASI KEHADIRAN
            </label>

            <select
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
              className="w-full bg-white/65 border border-[#ADACBA]/40 rounded-xl px-4 py-3 text-sm text-[#51464A] outline-none focus:border-[#B67A7D] transition"
            >
              <option value="Hadir">Hadir</option>
              <option value="Tidak Hadir">Tidak Hadir</option>
            </select>
          </div>

          {/* ERROR */}
          {errorMsg && (
            <p role="alert" className="text-red-600 text-xs text-center">
              {errorMsg}
            </p>
          )}

          {/* SUCCESS */}
          {successMsg && (
            <p role="status" className="text-[#697551] text-xs text-center">
              {successMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#661321] text-[#F4EFEA] text-[11px] tracking-[0.2em] transition duration-300 hover:bg-[#7B2636] disabled:opacity-50"
          >
            {loading ? "MENGIRIM..." : "KIRIM UCAPAN"}
          </button>

        </form>

        {/* WISH LIST */}
        <div className="wish-reveal max-w-xl mx-auto">

          <div className="flex items-center justify-between mb-5">
            <h3 className="font-ltsip text-[18px] text-[#661321]">
              Doa & Ucapan
            </h3>

            <span className="text-[10px] tracking-[0.1em] text-[#697551]">
              {wishes.length} PESAN
            </span>
          </div>

          <div className="max-h-[430px] overflow-y-auto space-y-3 pr-1">

            {fetching && (
              <p className="text-center text-sm text-[#697551] py-8">
                Memuat ucapan...
              </p>
            )}

            {!fetching && wishes.length === 0 && (
              <p className="text-center text-sm text-[#8B7D7D] py-10">
                Belum ada ucapan. Jadilah yang pertama memberikan doa ✦
              </p>
            )}

            {wishes.map((wish, index) => (
              <div
                key={wish.id ?? `${wish.name}-${index}`}
                className="bg-white/55 backdrop-blur-md border border-white/70 rounded-2xl p-4 md:p-5"
              >

                <div className="flex items-center gap-3 mb-3">

                  <div className="w-9 h-9 flex-shrink-0 rounded-full bg-[#661321] text-[#F4EFEA] flex items-center justify-center text-sm font-medium">
                    {getInitial(wish.name)}
                  </div>

                  <div className="flex-1 min-w-0">

                    <p className="font-semibold text-sm text-[#661321] truncate">
                      {wish.name}
                    </p>

                    <p
                      className={`text-[10px] mt-1 ${
                        wish.attendance === "Hadir"
                          ? "text-[#697551]"
                          : "text-[#B67A7D]"
                      }`}
                    >
                      {wish.attendance}
                    </p>

                  </div>

                </div>

                <p className="text-[12px] md:text-[13px] leading-[1.9] text-[#51464A] whitespace-pre-line break-words">
                  {wish.message}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* LOCAL FADE ANIMATION */}
      <style jsx>{`
        .wish-reveal {
          opacity: 0;
          transform: translateY(24px);
          transition:
            opacity 0.8s ease,
            transform 0.8s ease;
        }

        .wish-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

    </section>
  )
}
