import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Ask from "./pages/Ask";
import Yes from "./pages/Yes";
import Cuisine from "./pages/Cuisine";
import Restaurants from "./pages/Restaurants";
import Dessert from "./pages/Dessert";
import Summary from "./pages/Summary";
import Admin from "./pages/Admin";
import StickerBackground from "./components/StickerBackground";

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      <StickerBackground />

      <div className="w-full px-4 py-10 flex items-center justify-center">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/ask" element={<Ask />} />
          <Route path="/yes" element={<Yes />} />
          <Route path="/cuisine" element={<Cuisine />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/dessert" element={<Dessert />} />
          <Route path="/summary" element={<Summary />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </div>
  );
}
