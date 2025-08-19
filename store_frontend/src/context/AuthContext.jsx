import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api, { bindAuth } from "../api/client";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const s = localStorage.getItem("user");
        return s ? JSON.parse(s) : null;
    });
    const [accessToken, setAccessToken] = useState(null);
    const [bootstrapping, setBootstrapping] = useState(true);

    const refreshAccess = useCallback(async () => {
        try {
            const res = await api.post("/auth/refresh");
            const token = res.data?.accessToken;
            if (token) setAccessToken(token);
            return token;
        } catch (e) {
            setAccessToken(null);
            setUser(null);
            localStorage.removeItem("user");
            return null;
        }
    }, []);

    useEffect(() => {
        bindAuth(() => accessToken, refreshAccess);
    }, [accessToken, refreshAccess]);

    useEffect(() => {
        (async () => {
            await refreshAccess();
            setBootstrapping(false);
        })();
    }, [refreshAccess]);

    const login = async (email, password) => {
        const res = await api.post("/auth/login", { email, password });
        const { accessToken: token, user: u } = res.data;
        setAccessToken(token);
        setUser(u);
        localStorage.setItem("user", JSON.stringify(u));

        toast.success("Logged in successfully")
    }

    const register = async (payload) => {
        console.log(payload);
        try {
            await api.post("/auth/signup", payload);
            toast.success("Registered successfully. Please login.");
        } catch (err) {
            if (err.response?.status === 422) {
                toast.error("Please check the entered fields.");
            } else {
                toast.error("Something went wrong. Please try again.");
            }
        }
    };

    const logout = async () => {
        await api.post("/auth/logout");
        setAccessToken(null);
        setUser(null);
        localStorage.removeItem("user");
        toast.success("Logged out");
    };

    return (
        <AuthContext.Provider value={{ user, accessToken, login, register, logout, bootstrapping }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
