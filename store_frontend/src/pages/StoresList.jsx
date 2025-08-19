import { useEffect, useState } from "react";
import api from "../api/client";
import RatingStars from "../components/RatingStars";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const StoresList = () => {
  const { user } = useAuth();
  const nav = useNavigate();
  const [stores, setStores] = useState([]);
  const [q, setQ] = useState("");

  const load = async () => {
    const res = await api.get("/stores", { params: { qName: q } });
    setStores(res.data.data || res.data);
  };

  useEffect(() => {
    if (user) {
      load();
    }
  }, [q, user]);

  useEffect(() => {
    if (!user) {
      setStores([]);
      nav("/login");
    }
  }, [user, nav]);

  const handleRate = async (storeId, rating) => {
    if (!user) {
      nav("/login");
      return;
    }

    if (user.role === "ADMIN" || user.role === "STORE_OWNER") {
      toast.error("Admins and store owners cannot give ratings.");
      return;
    }

    await api.put(`/ratings/${storeId}`, { rating });
    await load();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-4 flex gap-2">
        <input
          placeholder="Search name or address"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
        <button
          onClick={load}
          className="px-4 bg-gray-700 text-white rounded"
        >
          Search
        </button>
      </div>

      <div className="grid gap-4">
        {stores.map((s) => (
          <div
            key={s.id}
            className="p-4 border rounded bg-white flex justify-between items-center"
          >
            <div>
              <div className="font-semibold text-lg">{s.name}</div>
              <div className="text-sm text-gray-600">{s.address}</div>
              <div className="text-sm mt-1">
                Overall: <strong>{s.avg_rating ?? 0}</strong>
              </div>
              <div className="text-sm">
                Your rating: <strong>{s.my_rating ?? "—"}</strong>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <RatingStars
                value={s.my_rating ?? 0}
                onChange={(r) => handleRate(s.id, r)}
              />
              <small className="text-gray-500">
                {user?.role === "ADMIN" || user?.role === "STORE_OWNER"
                  ? "Admins/Owners cannot rate"
                  : "Tap a star to rate"}
              </small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default StoresList;