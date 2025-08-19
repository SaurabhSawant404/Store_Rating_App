import { useEffect, useState } from "react";
import api from "../api/client";
import { toast } from "react-hot-toast";

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [qName, setQName] = useState("");
    const [role, setRole] = useState("");

    const [newUser, setNewUser] = useState({ name: "", email: "", address: "", password: "", role: "NORMAL_USER" });

    const load = async () => {
        try {
            const params = {};
            if (qName) params.qName = qName;
            if (role) params.role = role;
            const res = await api.get("/admin/users", { params });
            setUsers(res.data.data || res.data);
        } catch (err) {
            console.error("Failed to fetch users:", err);
        }
    };

    const addUser = async () => {
        try {
            await api.post("/admin/users", newUser);
            toast.success("User created successfully");
            setNewUser({ name: "", email: "", address: "", password: "", role: "NORMAL_USER" });
            load();
        } catch (err) {
            toast.error("Failed to create user");
        }
    };

    useEffect(() => {
        load();
    }, []);

    return (
        <div className="p-6">
            <h2 className="text-xl mb-4">Users</h2>

            <div className="mb-6 p-4 border rounded bg-gray-50">
                <h3 className="mb-2 font-semibold">Add User</h3>
                <div className="grid grid-cols-2 gap-2">
                    <input value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} placeholder="Name" className="p-2 border rounded" />
                    <input value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} placeholder="Email" className="p-2 border rounded" />
                    <input value={newUser.address} onChange={(e) => setNewUser({ ...newUser, address: e.target.value })} placeholder="Address" className="p-2 border rounded" />
                    <input type="password" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} placeholder="Password" className="p-2 border rounded" />
                    <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })} className="p-2 border rounded">
                        <option value="NORMAL_USER">Normal User</option>
                        <option value="STORE_OWNER">Store Owner</option>
                        <option value="ADMIN">Admin</option>
                    </select>
                </div>
                <button onClick={addUser} className="mt-2 px-4 py-2 bg-green-600 text-white rounded">Add User</button>
            </div>


            <div className="mb-4 flex gap-2">
                <input value={qName} onChange={(e) => setQName(e.target.value)} placeholder="Name" className="p-2 border rounded" />
                <select value={role} onChange={(e) => setRole(e.target.value)} className="p-2 border rounded">
                    <option value="">All roles</option>
                    <option value="NORMAL_USER">Normal User</option>
                    <option value="STORE_OWNER">Store Owner</option>
                    <option value="ADMIN">Admin</option>
                </select>
                <button onClick={load} className="px-4 bg-gray-800 text-white rounded">Filter</button>
            </div>


            <table className="w-full bg-white rounded shadow">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-2">Name</th>
                        <th className="p-2">Email</th>
                        <th className="p-2">Address</th>
                        <th className="p-2">Role</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((u) => (
                        <tr key={u.id} className="border-t">
                            <td className="p-2">{u.name}</td>
                            <td className="p-2">{u.email}</td>
                            <td className="p-2">{u.address}</td>
                            <td className="p-2">{u.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
export default AdminUsers;