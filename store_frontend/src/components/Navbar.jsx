import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <Link to="/" className="font-semibold text-lg">StoreRating</Link>

                {user?.role === "ADMIN" && <Link to="/admin" className="hover:underline">Admin</Link>}
                {user?.role === "STORE_OWNER" && <Link to="/owner" className="hover:underline">My Store</Link>}
            </div>

            <div>
                {!user ? (
                    <>
                        <Link to="/login" className="mr-4">Login</Link>
                        <Link to="/signup" className="bg-blue-500 px-3 py-1 rounded">Sign up</Link>
                    </>
                ) : (
                    <div className="flex items-center gap-4">
                        <span className="text-sm">{user.name} ({user.role})</span>
                        <button onClick={logout} className="bg-red-600 px-3 py-1 rounded">Logout</button>
                        <Link to="/change-password" className="bg-yellow-600 px-3 py-1 rounded">
                            Change Password
                        </Link>

                    </div>
                )}
            </div>
        </nav>
    );
}
export default Navbar;