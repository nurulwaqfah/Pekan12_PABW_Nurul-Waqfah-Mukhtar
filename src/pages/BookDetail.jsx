
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    getBook,
    uploadBookCover,
    deleteBookCover,
} from "../api/client";

import { useAuth } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL;

export default function BookDetail() {
    const { id } = useParams();
    const { isAuthenticated } = useAuth();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [coverFile, setCoverFile] = useState(null);
    const [coverLoading, setCoverLoading] = useState(false);
    const [coverVersion, setCoverVersion] = useState(0);

    // Mengambil data buku
    const fetchBook = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await getBook(id);
            setBook(response.data);
        } catch (err) {
            setError(err.message || "Gagal mengambil data buku");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBook();
    }, [id]);

    // Upload cover
    const handleUploadCover = async () => {
        if (!isAuthenticated) {
            alert("Silakan login terlebih dahulu!");
            return;
        }

        if (!coverFile) {
            alert("Pilih gambar sampul terlebih dahulu!");
            return;
        }

        const allowedTypes = ["image/jpeg", "image/png"];

        if (!allowedTypes.includes(coverFile.type)) {
            alert("Gunakan gambar JPG, JPEG, atau PNG!");
            return;
        }

        if (coverFile.size > 2 * 1024 * 1024) {
            alert("Ukuran gambar maksimal 2 MB!");
            return;
        }

        try {
            setCoverLoading(true);

            await uploadBookCover(id, coverFile);

            alert("Sampul buku berhasil diunggah!");

            setCoverFile(null);
            setCoverVersion((v) => v + 1);

            // Mengosongkan pilihan file
            const fileInput = document.getElementById("cover-upload");
            if (fileInput) fileInput.value = "";
        } catch (err) {
            const validationErrors = err.errors
                ? Object.values(err.errors).flat().join(", ")
                : "";

            alert(
                validationErrors ||
                err.message ||
                "Gagal mengunggah sampul"
            );
        } finally {
            setCoverLoading(false);
        }
    };

    // Hapus cover
    const handleDeleteCover = async () => {
        if (!isAuthenticated) {
            alert("Silakan login terlebih dahulu!");
            return;
        }

        const confirmed = window.confirm(
            "Yakin ingin menghapus sampul buku ini?"
        );

        if (!confirmed) return;

        try {
            setCoverLoading(true);

            await deleteBookCover(id);

            alert("Sampul buku berhasil dihapus!");

            setCoverVersion((v) => v + 1);
        } catch (err) {
            alert(err.message || "Gagal menghapus sampul");
        } finally {
            setCoverLoading(false);
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p>Memuat detail buku...</p>
            </div>
        );
    }

    // Error
    if (error || !book) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center">
                <h1 className="mb-3 text-2xl font-bold text-red-600">
                    Buku Tidak Ditemukan
                </h1>

                <p className="mb-5">{error}</p>

                <Link
                    to="/books"
                    className="rounded-lg bg-blue-700 px-5 py-3 text-white"
                >
                    Kembali ke Daftar Buku
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="mx-auto max-w-5xl">

                <h1 className="mb-6 text-3xl font-bold text-gray-800">
                    Detail Buku
                </h1>

                <div className="rounded-xl bg-white p-8 shadow-lg">
                    <div className="grid gap-8 md:grid-cols-2">

                        {/* BAGIAN SAMPUL */}
                        <div>
                            <div className="flex min-h-80 items-center justify-center rounded-lg bg-gray-100 p-4">
                                <img
                                    key={coverVersion}
                                    src={`${API_URL}/books/${book.id}/cover?v=${coverVersion}`}
                                    alt={`Sampul ${book.judul}`}
                                    className="max-h-96 w-full object-contain"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                />

                                <span className="text-gray-400">
                                    {/* Area sampul buku */}
                                </span>
                            </div>

                            {/* FORM UPLOAD SELALU DITAMPILKAN */}
                            <div className="mt-5 rounded-lg border border-blue-200 bg-blue-50 p-5">
                                <h3 className="mb-3 text-lg font-bold text-gray-800">
                                    Upload Sampul Buku
                                </h3>

                                {isAuthenticated ? (
                                    <>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
                                            Pilih gambar sampul
                                        </label>

                                        <input
                                            id="cover-upload"
                                            type="file"
                                            accept="image/jpeg,image/png,.jpg,.jpeg,.png"
                                            onChange={(e) => {
                                                setCoverFile(
                                                    e.target.files?.[0] || null
                                                );
                                            }}
                                            className="mb-4 block w-full rounded-lg border bg-white p-2 text-sm"
                                        />

                                        {coverFile && (
                                            <p className="mb-3 text-sm text-gray-600">
                                                File dipilih: {coverFile.name}
                                            </p>
                                        )}

                                        <div className="flex flex-wrap gap-2">
                                            <button
                                                type="button"
                                                onClick={handleUploadCover}
                                                disabled={
                                                    coverLoading || !coverFile
                                                }
                                                className="rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {coverLoading
                                                    ? "Memproses..."
                                                    : "Upload Sampul"}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={handleDeleteCover}
                                                disabled={coverLoading}
                                                className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                                            >
                                                Hapus Sampul
                                            </button>
                                        </div>

                                        <p className="mt-3 text-xs text-gray-500">
                                            Format JPG, JPEG, PNG. Maksimal 2 MB.
                                        </p>
                                    </>
                                ) : (
                                    <div>
                                        <p className="mb-3 text-sm text-gray-600">
                                            Login terlebih dahulu untuk mengelola sampul buku.
                                        </p>

                                        <Link
                                            to="/login"
                                            className="inline-block rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white"
                                        >
                                            Login
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* INFORMASI BUKU */}
                        <div>
                            <h2 className="mb-6 text-3xl font-bold text-gray-800">
                                {book.judul}
                            </h2>

                            <div className="space-y-5">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Penulis
                                    </p>
                                    <p className="font-medium">
                                        {book.penulis}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Penerbit
                                    </p>
                                    <p className="font-medium">
                                        {book.penerbit}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Tahun Terbit
                                    </p>
                                    <p className="font-medium">
                                        {book.tahun_terbit}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Stok Buku
                                    </p>
                                    <p className="font-semibold text-blue-700">
                                        {book.stok} buku
                                    </p>
                                </div>
                            </div>

                            {isAuthenticated && (
                                <Link
                                    to={`/books/${book.id}/edit`}
                                    className="mt-8 inline-block rounded-lg bg-yellow-500 px-5 py-3 font-semibold text-white"
                                >
                                    Edit Buku
                                </Link>
                            )}

                            <div className="mt-8 rounded-xl border border-blue-200 bg-blue-50 p-5">
                                <h3 className="mb-3 text-xl font-bold">
                                    Peminjaman Buku
                                </h3>

                                {isAuthenticated ? (
                                    Number(book.stok) > 0 ? (
                                        <Link
                                            to="/loans"
                                            className="inline-block rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white"
                                        >
                                            Lihat Peminjaman
                                        </Link>
                                    ) : (
                                        <p className="text-red-600">
                                            Stok buku sedang habis.
                                        </p>
                                    )
                                ) : (
                                    <Link
                                        to="/login"
                                        className="inline-block rounded-lg bg-blue-700 px-5 py-3 text-white"
                                    >
                                        Login untuk Meminjam
                                    </Link>
                                )}
                            </div>

                            <Link
                                to="/books"
                                className="mt-6 inline-block font-medium text-blue-700 hover:underline"
                            >
                                ← Kembali ke Daftar Buku
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
