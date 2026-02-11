import Card from "../components/Card";
import Button from "../components/Button";
import { useForm } from "../lib/FormContext";

export default function Summary() {
  const { form } = useForm();

  return (
    <Card>
      <h2 className="heading text-3xl mb-4">Our Valentine Plan 💘</h2>

      <div className="text-left space-y-2">
        <p>Valentine: {form.is_valentine ? "Yes 💖" : "No 😢"}</p>
        <p>Cuisine: {form.cuisine}</p>
        {form.cuisine_other && <p>Other: {form.cuisine_other}</p>}
        <p>Restaurant: {form.restaurant_choice}</p>
        <p>Dessert: {form.dessert_choice}</p>
      </div>

      <p className="mt-4 text-pink-600 font-semibold">
        See you on Valentine’s Day 💘
      </p>

      <Button className="mt-4">Saved!</Button>
    </Card>
  );
}
