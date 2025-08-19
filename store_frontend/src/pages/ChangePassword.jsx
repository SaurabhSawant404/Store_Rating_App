import { useState } from "react";
import api from "../api/client";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const ChangePassword = () => {
    const [form, setForm] = useState({ oldPassword: "", newPassword: "" });
    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            await api.post("/auth/change-password", form); // uses token in headers
            toast.success("Password changed successfully. Please login again.");
            nav("/admin");
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || "Failed to change password");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={submit} className="bg-white p-8 rounded shadow w-full max-w-md">
                <h2 className="text-2xl mb-4">Change Password</h2>
                <input
                    name="oldPassword"
                    placeholder="Old Password"
                    type="password"
                    value={form.oldPassword}
                    onChange={(e) => setForm({ ...form, oldPassword: e.target.value })}
                    className="w-full p-2 border mb-3 rounded"
                    required
                />
                <input
                    name="newPassword"
                    placeholder="New Password"
                    type="password"
                    value={form.newPassword}
                    onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
                    className="w-full p-2 border mb-3 rounded"
                    required
                />
                <button className="w-full bg-blue-600 text-white py-2 rounded">Change Password</button>
            </form>
        </div>
    );
}
export default ChangePassword;