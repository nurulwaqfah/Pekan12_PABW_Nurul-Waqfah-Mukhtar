import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();

    // Menunggu proses pemeriksaan login selesai
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-gray-600">
                    Memeriksa sesi login...
                </p>
            </div>
        );
    }

    // Jika belum login, arahkan ke halaman login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Jika sudah login, tampilkan halaman yang dilindungi
    return <Outlet />;
}
