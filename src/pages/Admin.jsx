import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Admin() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await supabase
        .from("responses")
        .select("*")
        .order("created_at", { ascending: false });

      setRows(data || []);
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Responses</h1>
      <div className="overflow-auto">
        <table className="w-full bg-white rounded-xl shadow">
          <thead className="bg-pink-200">
            <tr>
              <th className="p-2">Session</th>
              <th className="p-2">Valentine</th>
              <th className="p-2">Cuisine</th>
              <th className="p-2">Restaurant</th>
              <th className="p-2">Dessert</th>
              <th className="p-2">Created</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="p-2 text-xs">{r.session_id}</td>
                <td className="p-2">{String(r.is_valentine)}</td>
                <td className="p-2">{r.cuisine}</td>
                <td className="p-2">{r.restaurant_choice}</td>
                <td className="p-2">{r.dessert_choice}</td>
                <td className="p-2">{r.created_at}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
