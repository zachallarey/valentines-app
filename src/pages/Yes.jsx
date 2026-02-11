import { useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Button from "../components/Button";
import ProgressDots from "../components/ProgressDots";

export default function Yes() {
  const navigate = useNavigate();

  return (
    <Card>
      <ProgressDots step={2} />
      <h2 className="heading text-3xl text-pink-600">YAY!! We did it 💖</h2>
      <div className="flex gap-4 mt-4 justify-center">
        <img src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif" className="w-24 rounded-xl" />
        <img src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif" className="w-24 rounded-xl" />
      </div>
      <Button onClick={() => navigate("/cuisine")} className="mt-6">
        Next
      </Button>
    </Card>
  );
}
