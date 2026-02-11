import Card from "../components/Card";
import Button from "../components/Button";
import PageShell from "../components/PageShell";
import { useForm } from "../lib/FormContext";

export default function Summary() {
  const { form, updateForm } = useForm();

  const cuisineLabel =
    form.cuisine === "other" ? (form.cuisine_other || "Other") : form.cuisine;

  const handleFinalSave = async () => {
    // save again for safety
    await updateForm({
      is_valentine: form.is_valentine ?? true,
      cuisine: form.cuisine || "other",
      cuisine_other: form.cuisine === "other" ? form.cuisine_other : null,
      restaurant_choice: form.restaurant_choice || null,
      dessert_choice: form.dessert_choice || null,
    });
    alert("Saved! 💗");
  };

  return (
    <PageShell step={6} title="Our Plan" subtitle="designed by yours truly 💌">
      <Card>
        <div className="rounded-3xl border border-white/70 bg-gradient-to-br from-pink-100/70 via-purple-100/60 to-blue-100/70 p-5 text-left">
          <div className="flex items-center justify-between">
            <div className="heading text-3xl text-purple-700">Valentine Recap</div>
            <div className="text-2xl">🎀💗</div>
          </div>

          <div className="mt-4 space-y-3 text-purple-800">
            <div className="flex items-start gap-3">
              <span className="text-xl">💞</span>
              <div>
                <div className="font-semibold">Valentine</div>
                <div className="text-sm text-purple-700/90">
                  {form.is_valentine ? "Yes 💗" : "…we don’t talk about that 🙈"}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">🍽</span>
              <div>
                <div className="font-semibold">Cuisine</div>
                <div className="text-sm text-purple-700/90">{cuisineLabel || "—"}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">🏡</span>
              <div>
                <div className="font-semibold">Restaurant</div>
                <div className="text-sm text-purple-700/90">{form.restaurant_choice || "—"}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl">🍰</span>
              <div>
                <div className="font-semibold">Dessert</div>
                <div className="text-sm text-purple-700/90">{form.dessert_choice || "—"}</div>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between text-sm text-purple-600/90">
            <span>See you on Valentine’s Day 💘</span>
            <span className="text-lg">🫧✨</span>
          </div>
        </div>

        <div className="mt-5">
          <Button onClick={handleFinalSave}>Send / Save Final Answer 💌</Button>
        </div>

        <div className="mt-4 text-center text-xs text-purple-500/80">
          (i love you! come outside for the next surprise🎀 -zach)
        </div>
      </Card>
    </PageShell>
  );
}

