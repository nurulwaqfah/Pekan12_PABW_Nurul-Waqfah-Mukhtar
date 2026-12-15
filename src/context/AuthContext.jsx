import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import { apiRequest } from "../api/client";

// Membuat context autentikasi
const AuthContext = createContext(null);

// Membuat provider autentikasi
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Memeriksa sesi login ketika aplikasi pertama kali dibuka
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await apiRequest("/auth/me");
                setUser(response.data.user);
            } catch (error) {
                localStorage.removeItem("token");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    // Fungsi register
    const register = async (formData) => {
        const response = await apiRequest("/register", {
            method: "POST",
            body: JSON.stringify(formData),
        });

        const { user, token } = response.data;

        localStorage.setItem("token", token);
        setUser(user);

        return response;
    };

    // Fungsi login
    const login = async (formData) => {
        const response = await apiRequest("/login", {
            method: "POST",
            body: JSON.stringify(formData),
        });

        const { user, token } = response.data;

        localStorage.setItem("token", token);
        setUser(user);

        return response;
    };

    // Fungsi logout
    const logout = async () => {
        try {
            await apiRequest("/logout", {
                method: "POST",
            });
        } finally {
            localStorage.removeItem("token");
            setUser(null);
        }
    };

    // Menyediakan data dan fungsi autentikasi
    const value = {
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: Boolean(user),
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook untuk menggunakan autentikasi
export function useAuth() {
    return useContext(AuthContext);
}
