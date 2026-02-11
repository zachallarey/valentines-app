export default function ProgressDots({ step }) {
  const total = 5;
  return (
    <div className="flex justify-center gap-2 mb-4">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`w-3 h-3 rounded-full ${
            i < step ? "bg-pink-500" : "bg-gray-300"
          }`}
        />
      ))}
    </div>
  );
}
