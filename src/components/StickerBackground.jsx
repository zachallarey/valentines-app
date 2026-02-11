export default function StickerBackground() {
  const stickers = ["💗", "🎀", "💗", "✨", "🌸", "💞", "✨", "🎀", "🌸", "💞", "❤️"];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* soft blobs */}
      <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-pink-200/40 blur-3xl" />
      <div className="absolute top-10 -right-24 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute -bottom-28 left-1/3 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl" />

      {/* floating stickers */}
      {Array.from({ length: 16 }).map((_, i) => (
        <div
          key={i}
          className="float-sticker select-none"
          style={{
            left: `${(i * 7 + Math.random() * 14) % 100}%`,
            bottom: "-24px",
            animationDelay: `${i * 0.55}s`,
            fontSize: `${18 + (i % 5) * 6}px`,
            opacity: 0.9,
            filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.08))",
          }}
        >
          {stickers[i % stickers.length]}
        </div>
      ))}
    </div>
  );
}
