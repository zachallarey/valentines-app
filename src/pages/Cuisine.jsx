import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import { useForm } from "../lib/FormContext";

const options = [
  { key: "american", label: "American", icon: "🍔" },
  { key: "italian", label: "Italian", icon: "🍝" },
  { key: "asian", label: "Asian", icon: "🍜" },
  { key: "other", label: "Other", icon: "✨" },
];

export default function Cuisine() {
  const navigate = useNavigate();
  const { form, updateForm } = useForm();

  const [cuisine, setCuisine] = useState(form.cuisine || "");
  const [other, setOther] = useState(form.cuisine_other || "");

  const canContinue = cuisine && (cuisine !== "other" || other.trim());

  const handleContinue = async () => {
    await updateForm({
      cuisine,
      cuisine_other: cuisine === "other" ? other : null,
    });
    navigate("/restaurants");
  };

  return (
    <div className="w-full max-w-[520px] page-animate">
      <Card>
        <h2 className="heading text-5xl text-purple-700 text-center">Food</h2>

        <div className="mt-6 grid grid-cols-2 gap-3">
          {options.map((opt) => {
            const selected = cuisine === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => setCuisine(opt.key)}
                className={[
                  "rounded-3xl p-4 border text-left transition",
                  "bg-gradient-to-br from-pink-100/70 via-purple-100/60 to-blue-100/70",
                  selected ? "ring-2 ring-pink-200 border-pink-300 shadow-lg" : "border-white/70 hover:shadow-md",
                ].join(" ")}
              >
                <div className="text-3xl">{opt.icon}</div>
                <div className="mt-2 font-semibold text-purple-800">{opt.label}</div>
              </button>
            );
          })}
        </div>

        {cuisine === "other" && (
          <input
            className="mt-4 w-full rounded-2xl border border-white/70 bg-white/70 px-4 py-3 text-purple-800 outline-none focus:ring-2 focus:ring-pink-200"
            placeholder="Type cuisine…"
            value={other}
            onChange={(e) => setOther(e.target.value)}
          />
        )}

        <div className="mt-6">
          <Button
            onClick={handleContinue}
            disabled={!canContinue}
            className={!canContinue ? "opacity-60 cursor-not-allowed" : ""}
          >
            Continue 💗
          </Button>
        </div>
      </Card>
    </div>
  );
}
