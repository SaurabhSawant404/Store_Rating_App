import { useEffect, useState } from "react";
import api from "../api/client";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const OwnerDashboard = () => {
  const { bootstrapping, user } = useAuth();
  const [summary, setSummary] = useState({
    avg_rating: 0,
    ratings_count: 0,
    raters: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (bootstrapping) return;
    if (!user || user.role !== "STORE_OWNER") return;

    const fetchData = async () => {
      try {
        const res1 = await api.get("/owner/summary");
        const res2 = await api.get("/owner/raters?limit=10");
        setSummary({
          avg_rating: res1.data.data.avg_rating ?? 0,
          ratings_count: res1.data.data.ratings_count ?? 0,
          raters: res2.data.data ?? [],
        });
      } catch (err) {
        toast.error("Failed to load store dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [bootstrapping, user]);

  if (bootstrapping || loading) {
    return <div className="p-6">Loading store dashboard...</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">📊 My Store Dashboard</h2>

      <div className="bg-white shadow rounded-lg p-4 flex items-center justify-between">
        <div>
          <p className="text-gray-600">Average Rating</p>
          <p className="text-2xl font-bold text-yellow-500">
            ⭐ {summary.avg_rating}
          </p>
        </div>
        <div>
          <p className="text-gray-600">Total Ratings</p>
          <p className="text-2xl font-bold">{summary.ratings_count}</p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-3">Recent Raters</h3>
        {summary.raters.length === 0 ? (
          <p className="text-gray-500">No ratings yet.</p>
        ) : (
          <ul className="space-y-3">
            {summary.raters.map((r) => (
              <li
                key={r.user_id}
                className="p-4 bg-white rounded shadow hover:bg-gray-50"
              >
                <div className="font-semibold">{r.name} ({r.email})</div>
                <div>Rating: ⭐ {r.rating}</div>
                <div className="text-sm text-gray-500">
                  {new Date(r.updated_at).toLocaleString()}
                </div>
                {r.address && (
                  <div className="text-sm text-gray-600">
                    Address: {r.address}
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default OwnerDashboard;