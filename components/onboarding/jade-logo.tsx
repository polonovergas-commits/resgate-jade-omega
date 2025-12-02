"use client"

export function JadeLogo() {
  const imageUrl = "/images/gemini-generated-image-k04h31k04h31k04h.jpeg"

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-56 h-56 flex items-center justify-center">
        <img src={imageUrl || "/placeholder.svg"} alt="JADE OS Logo" className="w-full h-full object-contain font-serif" />
      </div>

      <p className="text-xs tracking-widest mt-4 uppercase" style={{ color: "rgba(59, 255, 156, 0.6)" }}>
        Sistema Operacional do Criador
      </p>
    </div>
  )
}
