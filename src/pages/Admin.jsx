import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Admin() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from("responses")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) console.error(error);
      setRows(data || []);
    };
    fetchData();
  }, []);

  return (
    <div className="w-full max-w-5xl page-animate">
      <div className="mb-4 text-center">
        <h1 className="heading text-5xl text-purple-700">Admin 💌</h1>
        <p className="text-sm text-purple-600/90">submissions (mobile-friendly)</p>
      </div>

      <div className="overflow-auto rounded-3xl border border-white/60 bg-white/75 backdrop-blur-md shadow-2xl">
        <table className="min-w-[900px] w-full text-sm">
          <thead className="bg-gradient-to-r from-pink-100 to-purple-100 text-purple-800">
            <tr>
              <th className="p-3 text-left">session_id</th>
              <th className="p-3 text-left">valentine</th>
              <th className="p-3 text-left">cuisine</th>
              <th className="p-3 text-left">other</th>
              <th className="p-3 text-left">restaurant</th>
              <th className="p-3 text-left">dessert</th>
              <th className="p-3 text-left">created</th>
              <th className="p-3 text-left">updated</th>
            </tr>
          </thead>
          <tbody className="text-purple-900">
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-white/60">
                <td className="p-3 font-mono text-xs">{r.session_id}</td>
                <td className="p-3">{String(r.is_valentine)}</td>
                <td className="p-3">{r.cuisine}</td>
                <td className="p-3">{r.cuisine_other || ""}</td>
                <td className="p-3">{r.restaurant_choice || ""}</td>
                <td className="p-3">{r.dessert_choice || ""}</td>
                <td className="p-3">{r.created_at}</td>
                <td className="p-3">{r.updated_at || ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
