import { useEffect, useState } from "react";
import api from "../api/client";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { bootstrapping, user } = useAuth();
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (bootstrapping) return;
    if (!user || user.role !== "ADMIN") return;

    const fetchStats = async () => {
      try {
        const r = await api.get("/admin/dashboard");
        setStats(r.data.data || r.data);
      } catch (err) {
        console.error("Failed to load admin stats", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [bootstrapping, user]);

  if (bootstrapping || loading) {
    return <div className="p-6">Loading admin dashboard...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Admin Dashboard</h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          Users<br /><strong>{stats.users}</strong>
        </div>
        <div className="p-4 bg-white rounded shadow">
          Stores<br /><strong>{stats.stores}</strong>
        </div>
        <div className="p-4 bg-white rounded shadow">
          Ratings<br /><strong>{stats.ratings}</strong>
        </div>
      </div>

      <div className="mt-6 flex gap-4">
        <Link to="/admin/users" className="px-4 py-2 bg-blue-600 text-white rounded">Manage Users</Link>
        <Link to="/admin/stores" className="px-4 py-2 bg-green-600 text-white rounded">Manage Stores</Link>
      </div>
    </div>
  );
}
export default AdminDashboard;