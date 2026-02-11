import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "../components/Card";
import Button from "../components/Button";
import ProgressDots from "../components/ProgressDots";
import { useForm } from "../lib/FormContext";

export default function Ask() {
  const navigate = useNavigate();
  const { updateForm } = useForm();
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const moveNo = () => {
    setNoPos({
      x: Math.random() * 100 - 50,
      y: Math.random() * 100 - 50,
    });
  };

  const handleYes = async () => {
    await updateForm({ is_valentine: true });
    navigate("/yes");
  };

  return (
    <Card>
      <ProgressDots step={1} />
      <h2 className="heading text-3xl mb-6">Will you be my Valentine Cynthia Qu?</h2>
      <div className="flex gap-4 justify-center relative">
        <Button onClick={handleYes}>YES</Button>

        <button
          onMouseEnter={moveNo}
          onTouchStart={moveNo}
          style={{
            transform: `translate(${noPos.x}px, ${noPos.y}px)`,
          }}
          className="bg-gray-300 px-6 py-3 rounded-2xl transition"
        >
          NO
        </button>
      </div>
    </Card>
  );
}