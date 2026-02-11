export default function FloatingHearts() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="heart text-pink-400"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: "-20px",
            animationDelay: `${i * 1}s`,
            fontSize: `${20 + Math.random() * 20}px`,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
