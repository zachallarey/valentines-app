export default function Card({ children }) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-white/60 rounded-3xl p-6 md:p-8 shadow-2xl glow-ring">
      {children}
    </div>
  );
}
