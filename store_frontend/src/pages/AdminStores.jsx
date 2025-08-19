import { useEffect, useState } from "react";
import api from "../api/client";
import { toast } from "react-hot-toast";

const AdminStores = () => {
    const [stores, setStores] = useState([]);
    const [owners, setOwners] = useState([]);
    const [newStore, setNewStore] = useState({ name: "", address: "", email: "", owner_id: "" });

    const loadStores = async () => {
        const res = await api.get("/admin/stores");
        setStores(res.data.data || res.data);
    };

    const loadOwners = async () => {
        const res = await api.get("/admin/users", { params: { role: "STORE_OWNER" } });
        setOwners(res.data.data || res.data);
    };

    const createStore = async () => {
        if (!newStore.name || !newStore.address || !newStore.email || !newStore.owner_id) {
            toast.error("Please fill all fields");
            return;
        }
        try {
            await api.post("/admin/stores", newStore);
            toast.success("Store created successfully");
            setNewStore({ name: "", address: "", email: "", owner_id: "" });
            loadStores();
        } catch (err) {
            console.error(err);
            toast.error("Failed to create store");
        }
    };

    useEffect(() => {
        loadStores();
        loadOwners();
    }, []);

    return (
        <div className="p-6">
            <h2 className="text-xl mb-4">Stores</h2>

            <div className="mb-6 p-4 bg-white rounded shadow">
                <h3 className="text-lg font-semibold mb-3">Add New Store</h3>
                <div className="flex gap-3 mb-3">
                    <input
                        value={newStore.name}
                        onChange={(e) => setNewStore({ ...newStore, name: e.target.value })}
                        placeholder="Store Name"
                        className="p-2 border rounded flex-1"
                    />
                    <input
                        value={newStore.address}
                        onChange={(e) => setNewStore({ ...newStore, address: e.target.value })}
                        placeholder="Store Address"
                        className="p-2 border rounded flex-1"
                    />
                </div>
                <div className="flex gap-3 mb-3">
                    <input
                        value={newStore.email}
                        onChange={(e) => setNewStore({ ...newStore, email: e.target.value })}
                        placeholder="Store Email"
                        type="email"
                        className="p-2 border rounded flex-1"
                    />
                    <select
                        value={newStore.owner_id}
                        onChange={(e) => setNewStore({ ...newStore, owner_id: e.target.value })}
                        className="p-2 border rounded flex-1"
                    >
                        <option value="">Select Store Owner</option>
                        {owners.map((o) => (
                            <option key={o.id} value={o.id}>
                                {o.name} ({o.email})
                            </option>
                        ))}
                    </select>
                </div>
                <button
                    onClick={createStore}
                    className="px-4 py-2 bg-blue-600 text-white rounded"
                >
                    Add Store
                </button>
            </div>

            <div className="grid gap-4">
                {stores.map((s) => (
                    <div key={s.id} className="p-4 bg-white rounded shadow flex justify-between">
                        <div>
                            <div className="font-semibold">{s.name}</div>
                            <div className="text-sm text-gray-600">{s.address}</div>
                            <div className="text-sm text-gray-600">{s.email}</div>
                            <div className="text-xs text-gray-500">Owner ID: {s.owner_id}</div>
                        </div>
                        <div className="text-right">
                            <div>Avg Rating: <strong>{s.avg_rating ?? 0}</strong></div>
                            <div>Ratings: {s.ratings_count}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default AdminStores;