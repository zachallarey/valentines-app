import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import ProgressDots from "../components/ProgressDots";
import { useForm } from "../lib/FormContext";
import { restaurantsByCuisine } from "../data/restaurants";

export default function Restaurants() {
  const navigate = useNavigate();
  const { form, updateForm } = useForm();
  const [choice, setChoice] = useState("");

  const list = restaurantsByCuisine[form.cuisine || "other"];

  const handleContinue = async () => {
    await updateForm({ restaurant_choice: choice });
    navigate("/dessert");
  };

  return (
    <Card>
      <ProgressDots step={4} />
      <h2 className="heading text-2xl mb-4">Pick a restaurant</h2>

      <div className="grid gap-3">
        {list.map((r) => (
          <button
            key={r.name}
            onClick={() => setChoice(r.name)}
            className={`p-3 rounded-xl border ${
              choice === r.name ? "bg-pink-200" : "bg-white"
            }`}
          >
            <div className="font-semibold">{r.name}</div>
            <div className="text-sm text-gray-500">{r.desc}</div>
          </button>
        ))}
      </div>

      <Button onClick={handleContinue} className="mt-4">
        Continue
      </Button>
    </Card>
  );
}
