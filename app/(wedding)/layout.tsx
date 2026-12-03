
export default function WeddingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen bg-white overflow-hidden">
      {children}
    </div>
  )
}
