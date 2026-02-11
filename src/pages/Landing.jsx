import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-[520px] page-animate">
      <Card>
        <h1 className="heading text-6xl text-purple-700 text-center">Valentine’s Day</h1>
        <p className="heading text-4xl text-pink-500 text-center mt-2">February 14, 2026</p>

        <div className="mt-8 flex justify-center">
          <Button onClick={() => navigate("/ask")} className="w-full">
            Continue :D
          </Button>
        </div>
      </Card>
    </div>
  );
}
