
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            alert(error.message || "Logout gagal");
        }
    };

    return (
        <nav className="bg-blue-700 text-white shadow-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

                {/* Logo */}
                <Link to="/" className="text-2xl font-bold">
                    SiPustaka
                </Link>

                {/* Menu navigasi */}
                <div className="flex items-center gap-5">

                    <Link to="/" className="hover:text-blue-200">
                        Beranda
                    </Link>

                    <Link to="/books" className="hover:text-blue-200">
                        Buku
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link
                                to="/loans"
                                className="hover:text-blue-200"
                            >
                                Peminjaman
                            </Link>

                            <span className="font-medium">
                                Halo, {user?.name}
                            </span>

                            <button
                                onClick={handleLogout}
                                className="rounded-lg bg-white px-4 py-2 font-semibold text-blue-700 hover:bg-blue-100"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/login"
                                className="hover:text-blue-200"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="rounded-lg bg-white px-4 py-2 font-semibold text-blue-700 hover:bg-blue-100"
                            >
                                Register
                            </Link>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
}
