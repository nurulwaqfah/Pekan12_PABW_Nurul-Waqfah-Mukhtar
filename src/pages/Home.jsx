
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
    const { isAuthenticated, user } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="mx-auto max-w-6xl px-6 py-20">
                <div className="rounded-2xl bg-blue-700 px-8 py-16 text-center text-white">
                    <h1 className="mb-4 text-4xl font-bold">
                        Selamat Datang di SiPustaka
                    </h1>

                    <p className="mx-auto mb-8 max-w-2xl text-lg">
                        Sistem Informasi Perpustakaan untuk melihat
                        koleksi buku dan mengelola peminjaman secara online.
                    </p>

                    {isAuthenticated ? (
                        <>
                            <p className="mb-6">
                                Halo, {user?.name}! Selamat datang kembali.
                            </p>

                            <Link
                                to="/books"
                                className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-100"
                            >
                                Lihat Koleksi Buku
                            </Link>
                        </>
                    ) : (
                        <div className="flex justify-center gap-4">
                            <Link
                                to="/login"
                                className="rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-100"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="rounded-lg border border-white px-6 py-3 font-semibold hover:bg-blue-600"
                            >
                                Register
                            </Link>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
