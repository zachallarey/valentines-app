import { useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import PageShell from "../components/PageShell";
import { useForm } from "../lib/FormContext";
import { restaurantsByCuisine } from "../data/restaurants";

export default function Restaurants() {
  const navigate = useNavigate();
  const { form, updateForm } = useForm();
  const [choice, setChoice] = useState(form.restaurant_choice || "");

  const cuisineKey = useMemo(() => {
    if (form.cuisine === "other") return "other";
    return form.cuisine || "american";
  }, [form.cuisine]);

  const list = restaurantsByCuisine[cuisineKey] || [];

  const title = form.cuisine === "other" ? (form.cuisine_other || "Other") : (form.cuisine || "American");

  const handleContinue = async () => {
    await updateForm({ restaurant_choice: choice });
    navigate("/dessert");
  };

  return (
    <PageShell step={5} title="Pick a spot" subtitle={`for ${title} ✨`}>
      <Card>
        <div className="grid gap-4">
          {list.map((r) => {
            const selected = choice === r.name;
            return (
              <button
                key={r.name}
                type="button"
                onClick={() => setChoice(r.name)}
                className={[
                  "text-left rounded-3xl overflow-hidden border transition bg-white/60",
                  selected
                    ? "border-pink-300 ring-2 ring-pink-200 shadow-xl"
                    : "border-white/70 hover:shadow-lg",
                ].join(" ")}
              >
                <div className="relative">
                  <img
                    src={r.img}
                    alt={r.name}
                    className="h-36 w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 h-10 w-10 rounded-full bg-white/80 border border-white/70 flex items-center justify-center shadow">
                    <img src={r.logo} alt="logo" className="h-6 w-6" />
                  </div>
                  <div className="absolute bottom-3 right-3 text-xs px-3 py-1 rounded-full bg-white/75 border border-white/70 text-purple-700">
                    {selected ? "Selected 💗" : "Tap to select"}
                  </div>
                </div>

                <div className="p-4">
                  <div className="font-semibold text-purple-900 text-lg">{r.name}</div>
                  <div className="text-sm text-purple-700/90 mt-1">{r.desc}</div>

                  <div className="mt-3">
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-purple-700 underline decoration-pink-300 hover:decoration-pink-400"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View menu ↗
                    </a>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <Button
            onClick={handleContinue}
            disabled={!choice}
            className={!choice ? "opacity-60 cursor-not-allowed" : ""}
          >
            Continue 🫧
          </Button>
        </div>
      </Card>
    </PageShell>
  );
}
