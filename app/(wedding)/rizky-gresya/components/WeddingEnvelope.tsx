
"use client"

import { useEffect, useRef, useState } from "react"

export default function WeddingEnvelope() {
  const [tab, setTab] = useState<"transfer" | "kirim">("transfer")
  const [copied, setCopied] = useState("")
  const sectionRef = useRef<HTMLElement>(null)

  // DATA REKENING
  const rekening = [
    {
      bank: "BCA",
      number: "4610433621",
      owner: "Gresya Erly Y",
      image: "/rizky-gresya/atm-card-mempelai-wanita-01.png",
    },
    {
      bank: "BNI",
      number: "1992055204",
      owner: "Gresya Erly Y",
      image: "/rizky-gresya/atm-card-mempelai-wanita-02.png",
    },
  ]

  // DATA PENERIMA HADIAH
  const penerima = {
    nama: "Gresya Erly Yudiawati",
    alamat:
      "Ds. Dayu, Kecamatan Purwoasri, Kabupaten Kediri, RT 001 RW 002",
    telp: "+6282229084923",
  }

  // FORM PENGIRIM
  const [nama, setNama] = useState("")
  const [alamat, setAlamat] = useState("")
  const [telp, setTelp] = useState("")

  // FADE UP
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

  // COPY REKENING
  const copyRek = async (number: string, bank: string) => {
    try {
      await navigator.clipboard.writeText(number)
      setCopied(bank)

      setTimeout(() => {
        setCopied("")
      }, 2500)
    } catch {
      alert("Nomor rekening gagal disalin. Silakan salin secara manual.")
    }
  }

  // ESCAPE HTML UNTUK DATA FORM
  const escapeHTML = (value: string) =>
    value.replace(/[&<>"']/g, (char) => {
      const entities: Record<string, string> = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }
      return entities[char]
    })

  // CETAK LABEL
  const printLabel = () => {
    if (!nama.trim() || !alamat.trim() || !telp.trim()) {
      alert("Mohon lengkapi nama, alamat, dan nomor telepon pengirim.")
      return
    }

    const now = new Date()

    const fileName =
      `label_pengiriman_${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()}`

    const win = window.open("", "_blank")

    if (!win) {
      alert("Pop-up diblokir. Izinkan pop-up untuk mencetak label.")
      return
    }

    const senderName = escapeHTML(nama)
    const senderAddress = escapeHTML(alamat)
    const senderPhone = escapeHTML(telp)

    const recipientName = escapeHTML(penerima.nama)
    const recipientAddress = escapeHTML(penerima.alamat)
    const recipientPhone = escapeHTML(penerima.telp)

    win.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>${fileName}</title>

        <style>
          @page {
            size: A5 landscape;
            margin: 0;
          }

          * {
            box-sizing: border-box;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          body {
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
            background: white;
          }

          .label {
            width: 21cm;
            min-height: 14.8cm;
            padding: 18px;
            border: 2px solid #661321;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
          }

          .header {
            background: #661321;
            color: white;
            text-align: center;
            font-size: 22px;
            font-weight: bold;
            padding: 12px;
            border-radius: 7px;
            margin-bottom: 22px;
          }

          .row {
            display: flex;
            font-size: 15px;
            margin-bottom: 13px;
            line-height: 1.5;
          }

          .label-name {
            width: 145px;
            flex-shrink: 0;
            font-weight: bold;
          }

          .separator {
            width: 15px;
            flex-shrink: 0;
          }

          .value {
            flex: 1;
            white-space: pre-line;
          }

          .divider {
            height: 2px;
            background: #B67A7D;
            margin: 17px 0;
          }

          .footer {
            background: #661321;
            color: white;
            text-align: center;
            font-size: 14px;
            font-weight: bold;
            padding: 10px;
            border-radius: 6px;
            margin-top: 18px;
          }
        </style>
      </head>

      <body>
        <div class="label">

          <div>
            <div class="header">
              KETERANGAN PENGIRIMAN PAKET
            </div>

            <div class="row">
              <div class="label-name">Nama Pengirim</div>
              <div class="separator">:</div>
              <div class="value">${senderName}</div>
            </div>

            <div class="row">
              <div class="label-name">Alamat</div>
              <div class="separator">:</div>
              <div class="value">${senderAddress}</div>
            </div>

            <div class="row">
              <div class="label-name">No. Telp</div>
              <div class="separator">:</div>
              <div class="value">${senderPhone}</div>
            </div>

            <div class="divider"></div>

            <div class="row">
              <div class="label-name">Nama Penerima</div>
              <div class="separator">:</div>
              <div class="value">${recipientName}</div>
            </div>

            <div class="row">
              <div class="label-name">Alamat</div>
              <div class="separator">:</div>
              <div class="value">${recipientAddress}</div>
            </div>

            <div class="row">
              <div class="label-name">No. Telp</div>
              <div class="separator">:</div>
              <div class="value">${recipientPhone}</div>
            </div>
          </div>

          <div class="footer">
            TEMPELKAN LABEL INI DI ATAS PAKET
          </div>

        </div>

        <script>
          window.onload = function() {
            window.print()
          }
        </script>
      </body>
      </html>
    `)

    win.document.close()
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full px-5 pt-14 pb-20 md:pt-20 md:pb-28 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* LABEL */}
        <p className="fade-up fade-delay-1 text-[10px] tracking-[0.35em] text-[#697551] mb-4">
          A TOKEN OF LOVE
        </p>

        {/* TITLE */}
        <h2 className="fade-up fade-delay-2 font-ltsip text-[24px] md:text-[30px] tracking-[0.08em] text-[#661321]">
          Amplop Digital
        </h2>

        {/* DIVIDER */}
        <div className="fade-up fade-delay-3 relative w-32 h-[1px] mx-auto mt-5 mb-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#B67A7D] to-transparent opacity-80" />
          <div className="absolute inset-0 animate-dividerShine bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
        </div>

        {/* GLASS CONTAINER */}
        <div className="fade-up fade-delay-4 max-w-md mx-auto bg-white/40 backdrop-blur-xl border border-white/60 rounded-[26px] shadow-[0_15px_50px_rgba(70,35,55,0.08)] p-5 md:p-7 space-y-6">

          {/* DESCRIPTION */}
          <p className="text-[12px] md:text-[14px] leading-[2.1] tracking-[0.02em] text-[#51464A] font-light">
            Doa restu Anda merupakan karunia yang sangat berarti
            bagi kami. Namun apabila memberi adalah ungkapan
            tanda kasih, Anda dapat memberikan hadiah melalui
            pilihan berikut.
          </p>

          {/* TAB BUTTON */}
          <div className="flex p-1 rounded-full bg-white/50 border border-white/70">

            <button
              type="button"
              onClick={() => setTab("transfer")}
              className={`flex-1 py-2.5 rounded-full text-[11px] tracking-[0.12em] transition-all duration-300 ${
                tab === "transfer"
                  ? "bg-[#661321] text-white shadow-md"
                  : "text-[#51464A]"
              }`}
            >
              TRANSFER
            </button>

            <button
              type="button"
              onClick={() => setTab("kirim")}
              className={`flex-1 py-2.5 rounded-full text-[11px] tracking-[0.12em] transition-all duration-300 ${
                tab === "kirim"
                  ? "bg-[#661321] text-white shadow-md"
                  : "text-[#51464A]"
              }`}
            >
              KIRIM HADIAH
            </button>

          </div>

          {/* TRANSFER */}
          {tab === "transfer" && (
            <div className="space-y-5">

              <p className="text-[11px] text-[#697551]">
                Pilih kartu untuk menyalin nomor rekening
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">

                {rekening.map((item) => (
                  <button
                    key={item.bank}
                    type="button"
                    onClick={() => copyRek(item.number, item.bank)}
                    className="group flex flex-col items-center gap-3 transition duration-300 hover:-translate-y-1"
                  >
                    <img
                      src={item.image}
                      alt={`Kartu rekening ${item.bank} ${item.owner}`}
                      className="w-full max-w-[230px] h-auto object-contain drop-shadow-md transition duration-300 group-hover:drop-shadow-xl"
                    />

                    <span className="text-[10px] tracking-[0.15em] text-[#697551]">
                      {copied === item.bank
                        ? "✓ NOMOR TERSALIN"
                        : `SALIN REKENING ${item.bank}`}
                    </span>
                  </button>
                ))}

              </div>

              <p className="text-[10px] text-[#8B7D7D]">
                Terima kasih atas tanda kasih dan doa yang diberikan.
              </p>

            </div>
          )}

          {/* KIRIM HADIAH */}
          {tab === "kirim" && (
            <div className="space-y-4 text-left">

              <p className="text-center text-[11px] leading-[1.8] text-[#697551]">
                Silakan isi informasi pengirim untuk membuat
                label pengiriman hadiah.
              </p>

              <input
                type="text"
                placeholder="Nama Pengirim"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="w-full bg-white/60 border border-white/80 rounded-xl px-4 py-3 text-sm text-[#51464A] outline-none focus:border-[#B67A7D] transition"
              />

              <textarea
                placeholder="Alamat Lengkap Pengirim"
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                rows={3}
                className="w-full bg-white/60 border border-white/80 rounded-xl px-4 py-3 text-sm text-[#51464A] outline-none focus:border-[#B67A7D] transition resize-none"
              />

              <input
                type="tel"
                placeholder="Nomor Telepon Pengirim"
                value={telp}
                onChange={(e) => setTelp(e.target.value)}
                className="w-full bg-white/60 border border-white/80 rounded-xl px-4 py-3 text-sm text-[#51464A] outline-none focus:border-[#B67A7D] transition"
              />

              {/* RECIPIENT INFO */}
              <div className="rounded-xl bg-[#F4EFEA]/80 border border-white/80 p-4 space-y-2">

                <p className="text-[10px] tracking-[0.2em] text-[#697551]">
                  ALAMAT PENERIMA
                </p>

                <p className="text-sm font-medium text-[#661321]">
                  {penerima.nama}
                </p>

                <p className="text-[11px] leading-[1.8] text-[#51464A]">
                  {penerima.alamat}
                </p>

                <p className="text-[11px] text-[#51464A]">
                  {penerima.telp}
                </p>

              </div>

              {/* PRINT BUTTON */}
              <button
                type="button"
                onClick={printLabel}
                className="w-full py-3 rounded-full bg-[#661321] text-[#F4EFEA] text-[11px] tracking-[0.2em] shadow-md hover:bg-[#7B2636] hover:-translate-y-0.5 transition duration-300"
              >
                CETAK LABEL PENGIRIMAN
              </button>

              <p className="text-center text-[10px] text-[#8B7D7D]">
                Label akan terbuka pada halaman baru untuk dicetak.
              </p>

            </div>
          )}

        </div>

        {/* ORNAMENT */}
        <div className="fade-up fade-delay-5 flex items-center justify-center gap-4 mt-8">
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
          <span className="text-[#B67A7D] text-base">✦</span>
          <span className="w-10 h-[1px] bg-[#B67A7D]/70" />
        </div>

      </div>
    </section>
  )
}
