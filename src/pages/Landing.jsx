import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import FloatingHearts from "../components/FloatingHearts";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full flex justify-center">
      <FloatingHearts />
      <Card>
        <h1 className="heading text-5xl text-pink-600">Valentine’s Day</h1>
        <p className="text-2xl mt-2 text-rose-500">February 14</p>
        <Button onClick={() => navigate("/ask")} className="mt-6">
          Continue
        </Button>
      </Card>
    </div>
  );
}
