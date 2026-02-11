export default function ProgressDots({ step = 1, total = 6 }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-3">
      {Array.from({ length: total }).map((_, i) => {
        const active = i < step;
        return (
          <span
            key={i}
            className={[
              "h-2.5 w-2.5 rounded-full transition",
              active
                ? "bg-gradient-to-r from-pink-300 to-purple-300 shadow"
                : "bg-purple-200/60",
            ].join(" ")}
          />
        );
      })}
    </div>
  );
}
