
import { useEffect, useState } from "react";
import { getLoans, apiRequest } from "../api/client";

export default function Loans() {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchLoans = async () => {
        try {
            const response = await getLoans();
            setLoans(response.data || []);
            setError("");
        } catch (err) {
            setError(err.message || "Gagal mengambil data peminjaman");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLoans();
    }, []);

    const handleReturn = async (id) => {
        const confirmed = window.confirm(
            "Apakah kamu yakin ingin mengembalikan buku ini?"
        );

        if (!confirmed) return;

        try {
            await apiRequest(`/loans/${id}`, {
                method: "PATCH",
                body: JSON.stringify({
                    status: "Dikembalikan",
                }),
            });

            alert("Buku berhasil dikembalikan!");
            fetchLoans();
        } catch (err) {
            alert(err.message || "Pengembalian gagal");
        }
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Apakah kamu yakin ingin menghapus riwayat peminjaman ini?"
        );

        if (!confirmed) return;

        try {
            await apiRequest(`/loans/${id}`, {
                method: "DELETE",
            });

            alert("Riwayat peminjaman berhasil dihapus!");
            fetchLoans();
        } catch (err) {
            alert(err.message || "Gagal menghapus peminjaman");
        }
    };

    if (loading) {
        return (
            <div className="p-10 text-center">
                Memuat data peminjaman...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="mx-auto max-w-6xl">
                <h1 className="text-3xl font-bold text-gray-800">
                    Peminjaman Buku
                </h1>

                <p className="mb-8 mt-2 text-gray-500">
                    Daftar buku yang sedang dan telah kamu pinjam.
                </p>

                {error && (
                    <div className="mb-5 rounded-lg bg-red-100 p-4 text-red-700">
                        {error}
                    </div>
                )}

                {!error && loans.length === 0 ? (
                    <div className="rounded-xl bg-white p-10 text-center shadow">
                        Belum ada riwayat peminjaman buku.
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-xl bg-white shadow">
                        <table className="w-full text-left">
                            <thead className="bg-blue-700 text-white">
                                <tr>
                                    <th className="p-4">No.</th>
                                    <th className="p-4">Judul Buku</th>
                                    <th className="p-4">Tanggal Pinjam</th>
                                    <th className="p-4">Tanggal Kembali</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loans.map((loan, index) => (
                                    <tr
                                        key={loan.id}
                                        className="border-b"
                                    >
                                        <td className="p-4">
                                            {index + 1}
                                        </td>

                                        <td className="p-4">
                                            {loan.book?.judul || "Buku tidak ditemukan"}
                                        </td>

                                        <td className="p-4">
                                            {loan.tanggal_pinjam}
                                        </td>

                                        <td className="p-4">
                                            {loan.tanggal_kembali || "-"}
                                        </td>

                                        <td className="p-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-sm ${
                                                    loan.status === "Dipinjam"
                                                        ? "bg-yellow-100 text-yellow-700"
                                                        : "bg-green-100 text-green-700"
                                                }`}
                                            >
                                                {loan.status}
                                            </span>
                                        </td>

                                        <td className="p-4">
                                            <div className="flex flex-wrap gap-2">
                                                {loan.status === "Dipinjam" && (
                                                    <button
                                                        onClick={() => handleReturn(loan.id)}
                                                        className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white hover:bg-green-700"
                                                    >
                                                        Kembalikan
                                                    </button>
                                                )}

                                                <button
                                                    onClick={() => handleDelete(loan.id)}
                                                    className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
