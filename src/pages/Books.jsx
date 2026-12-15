import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBooks, deleteBook } from "../api/client";
import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL;

export default function Books() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { isAuthenticated } = useAuth();

    const fetchBooks = async () => {
        try {
            const response = await getBooks();
            setBooks(response.data || []);
            setError("");
        } catch (err) {
            setError(err.message || "Gagal mengambil data buku");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Apakah kamu yakin ingin menghapus buku ini?"
        );

        if (!confirmed) return;

        try {
            await deleteBook(id);
            alert("Buku berhasil dihapus!");
            fetchBooks();
        } catch (err) {
            alert(err.message || "Gagal menghapus buku");
        }
    };

    if (loading) {
        return <p className="p-10 text-center">Memuat data buku...</p>;
    }

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800">
                            Koleksi Buku
                        </h1>

                        <p className="mt-2 text-gray-500">
                            Daftar koleksi buku SiPustaka.
                        </p>
                    </div>

                    {isAuthenticated && (
                        <Link
                            to="/books/create"
                            className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                        >
                            + Tambah Buku
                        </Link>
                    )}
                </div>

                {error && (
                    <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {!error && books.length === 0 ? (
                    <div className="rounded-xl bg-white p-10 text-center shadow">
                        Belum ada buku yang tersedia.
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {books.map((book) => (
                            <div
                                key={book.id}
                                className="overflow-hidden rounded-xl bg-white shadow"
                            >
                                <img
                                    src={`${API_URL}/books/${book.id}/cover`}
                                    alt={book.judul}
                                    className="h-56 w-full bg-gray-100 object-contain"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                />

                                <div className="p-5">
                                    <h2 className="mb-2 text-xl font-bold">
                                        {book.judul}
                                    </h2>

                                    <p className="text-sm text-gray-600">
                                        Penulis: {book.penulis}
                                    </p>

                                    <p className="text-sm text-gray-600">
                                        Penerbit: {book.penerbit}
                                    </p>

                                    <p className="text-sm text-gray-600">
                                        Tahun: {book.tahun_terbit}
                                    </p>

                                    <p className="mb-4 mt-2 font-semibold text-blue-700">
                                        Stok: {book.stok}
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        <Link
                                            to={`/books/${book.id}`}
                                            className="rounded-lg bg-blue-700 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                                        >
                                            Detail
                                        </Link>

                                        {isAuthenticated && (
                                            <>
                                                <Link
                                                    to={`/books/${book.id}/edit`}
                                                    className="rounded-lg bg-yellow-500 px-3 py-2 text-sm font-semibold text-white hover:bg-yellow-600"
                                                >
                                                    Edit
                                                </Link>

                                                <button
                                                    onClick={() => handleDelete(book.id)}
                                                    className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                                                >
                                                    Hapus
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
