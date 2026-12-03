
"use client"

import WeddingCover from "./components/WeddingCover"


export default function Page() {
  const guest = "Tamu Undangan"

  return (
    <main className="fixed inset-0 w-full h-[100dvh] overflow-hidden overscroll-none">
      <WeddingCover guest={guest} />
    </main>
  )
}
