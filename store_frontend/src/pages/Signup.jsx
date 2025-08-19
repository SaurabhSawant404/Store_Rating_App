import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
    const { register } = useAuth();
    const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        await register(form);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={submit} className="bg-white p-8 rounded shadow w-full max-w-md">
                <h2 className="text-2xl mb-4">Create account</h2>
                <input name="name" placeholder="Full name" value={form.name} onChange={onChange}
                    className="w-full p-2 border mb-3 rounded" required />
                <input name="email" placeholder="Email" value={form.email} onChange={onChange}
                    className="w-full p-2 border mb-3 rounded" type="email" required />
                <input name="address" placeholder="Address" value={form.address} onChange={onChange}
                    className="w-full p-2 border mb-3 rounded" />
                <input name="password" placeholder="Password" value={form.password} onChange={onChange}
                    className="w-full p-2 border mb-3 rounded" type="password" required />
                <button className="w-full bg-green-600 text-white py-2 rounded">Sign up</button>
            </form>
        </div>
    );
}
export default Signup;