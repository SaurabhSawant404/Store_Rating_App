import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
    const { login } = useAuth();
    const nav = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });

    const submit = async (e) => {
        e.preventDefault();
        try {
            await login(form.email, form.password);
            nav("/");
        } catch (err) {
            console.log(err);
            toast.error("Invalid email or password");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={submit} className="bg-white p-8 rounded shadow w-full max-w-md">
                <h2 className="text-2xl mb-4">Login</h2>
                <input name="email" placeholder="Email" value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full p-2 border mb-3 rounded" required />
                <input name="password" placeholder="Password" value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    className="w-full p-2 border mb-3 rounded" type="password" required />
                <button className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
            </form>
        </div>
    );
}

export default Login;
