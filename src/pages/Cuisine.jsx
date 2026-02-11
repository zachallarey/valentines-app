import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import ProgressDots from "../components/ProgressDots";
import { useForm } from "../lib/FormContext";

export default function Cuisine() {
  const navigate = useNavigate();
  const { updateForm } = useForm();
  const [cuisine, setCuisine] = useState("");
  const [other, setOther] = useState("");

  const handleContinue = async () => {
    await updateForm({
      cuisine,
      cuisine_other: cuisine === "other" ? other : null,
    });
    navigate("/restaurants");
  };

  const options = ["american", "italian", "asian", "other"];

  return (
    <Card>
      <ProgressDots step={3} />
      <h2 className="heading text-2xl mb-4">What would you like to eat?</h2>

      <div className="grid gap-3">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => setCuisine(opt)}
            className={`p-3 rounded-xl border ${
              cuisine === opt ? "bg-pink-200" : "bg-white"
            }`}
          >
            {opt.toUpperCase()}
          </button>
        ))}
      </div>

      {cuisine === "other" && (
        <input
          className="border rounded-xl p-2 mt-3 w-full"
          placeholder="Type cuisine..."
          value={other}
          onChange={(e) => setOther(e.target.value)}
        />
      )}

      <Button onClick={handleContinue} className="mt-4">
        Continue
      </Button>
    </Card>
  );
}
