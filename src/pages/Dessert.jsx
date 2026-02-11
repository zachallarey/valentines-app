import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import PageShell from "../components/PageShell";
import { useForm } from "../lib/FormContext";

const desserts = [
  { label: "Ice cream", icon: "🍨", bg: "from-blue-100 to-pink-100" },
  { label: "Banana Bread", icon: "🍌🍞", bg: "from-pink-100 to-purple-100" },
  { label: "Cookies", icon: "🍪", bg: "from-purple-100 to-blue-100" },
  { label: "...me...", icon: "🫦", bg: "from-pink-100 to-blue-100" },
];

export default function Dessert() {
  const navigate = useNavigate();
  const { form, updateForm } = useForm();
  const [dessert, setDessert] = useState(form.dessert_choice || "");

  const handleContinue = async () => {
    await updateForm({ dessert_choice: dessert });
    navigate("/summary");
  };

  return (
    <PageShell step={6} title="Dessert" subtitle="my favorite part 💗">
      <Card>
        <div className="grid grid-cols-2 gap-3">
          {desserts.map((d) => {
            const selected = dessert === d.label;
            return (
              <button
                key={d.label}
                type="button"
                onClick={() => setDessert(d.label)}
                className={[
                  "rounded-3xl p-4 text-left border transition bg-gradient-to-br",
                  d.bg,
                  selected
                    ? "border-pink-300 ring-2 ring-pink-200 shadow-lg"
                    : "border-white/70 hover:shadow-md",
                ].join(" ")}
              >
                <div className="text-3xl">{d.icon}</div>
                <div className="mt-2 font-semibold text-purple-800">{d.label}</div>
                <div className="text-xs text-purple-600/80 mt-1">
                  tap to choose
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <Button
            onClick={handleContinue}
            disabled={!dessert}
            className={!dessert ? "opacity-60 cursor-not-allowed" : ""}
          >
            Continue 🍓
          </Button>
        </div>
      </Card>
    </PageShell>
  );
}
