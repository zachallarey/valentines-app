import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import PageShell from "../components/PageShell";
import confetti from "canvas-confetti";

export default function Yes() {
  const navigate = useNavigate();

  useEffect(() => {
    confetti({
      particleCount: 160,
      spread: 95,
      origin: { y: 0.65 },
      colors: ["#ffd6e8", "#d9d6ff", "#cfe9ff", "#ffc8dd", "#ffffff"],
    });
    // tiny second burst
    setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ffd6e8", "#d9d6ff", "#cfe9ff", "#ffffff"],
      });
    }, 350);
  }, []);

  const gifs = [
  // sanrio / cute
  "https://media.giphy.com/media/xKRa4f8OO5jiw/giphy.gif",
  "https://media.giphy.com/media/7OHMsFkHijlZ6P8Nt6/giphy.gif",
  "https://media.giphy.com/media/9isjSHHn5z3i/giphy.gif",
  "https://media.giphy.com/media/rbqDfmD0WgNsizmju4/giphy.gif",
  "https://media.giphy.com/media/Gpqk76tiVKjn2/giphy.gif",
  "https://media.giphy.com/media/9ZsHoKnjg4ykx3mzTR/giphy.gif",

  // cat themed
  "https://media.giphy.com/media/5dUllWbKVlaqmMTvHb/giphy.gif",
  "https://media.giphy.com/media/901mxGLGQN2PyCQpoc/giphy.gif", // center one
  "https://media.giphy.com/media/vPzbDN4rBxuvtpSpzF/giphy.gif",
];

  return (
    <PageShell step={3} title="YIIIPPEEEE!!!" subtitle="she said yesss :3 💗">
      <Card>
        <h2 className="heading text-5xl text-pink-500 drop-shadow-sm">
          Valentine accepted 💞
        </h2>
        <p className="mt-2 text-purple-600/90 text-sm">
          the cute gifs i chose 😛
        </p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {gifs.map((src, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden border border-white/70 bg-white/60 shadow-sm"
            >
              <img
                src={src}
                alt="cute gif"
                className="h-24 w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Button onClick={() => navigate("/cuisine")}>Next ➜</Button>
        </div>

        <p className="mt-3 text-xs text-purple-500/80">
          (this is what ive been working on 🫶)
        </p>
      </Card>
    </PageShell>
  );
}
