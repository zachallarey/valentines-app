import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import ProgressDots from "../components/ProgressDots";
import { useForm } from "../lib/FormContext";

export default function Dessert() {
  const navigate = useNavigate();
  const { updateForm } = useForm();
  const [dessert, setDessert] = useState("");

  const options = ["Ice cream", "Cake", "Cookies", "Surprise me"];

  const handleContinue = async () => {
    await updateForm({ dessert_choice: dessert });
    navigate("/summary");
  };

  return (
    <Card>
      <ProgressDots step={5} />
      <h2 className="heading text-2xl mb-4">Pick a dessert</h2>

      <div className="grid gap-3">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => setDessert(opt)}
            className={`p-3 rounded-xl border ${
              dessert === opt ? "bg-pink-200" : "bg-white"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <Button onClick={handleContinue} className="mt-4">
        Continue
      </Button>
    </Card>
  );
}
