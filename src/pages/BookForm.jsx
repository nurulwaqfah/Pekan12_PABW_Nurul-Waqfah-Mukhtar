import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBook, createBook, updateBook } from "../api/client";

export default function BookForm() {
    const { id } = useParams();
    const navigate = useNavigate();

    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        judul: "",
        penulis: "",
        penerbit: "",
        tahun_terbit: "",
        stok: "",
    });

    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!isEdit) return;

        const fetchBook = async () => {
            try {
                const response = await getBook(id);
                const book = response.data;

                setForm({
                    judul: book.judul || "",
                    penulis: book.penulis || "",
                    penerbit: book.penerbit || "",
                    tahun_terbit: book.tahun_terbit || "",
                    stok: book.stok ?? "",
                });
            } catch (err) {
                setError(err.message || "Gagal mengambil data buku");
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id, isEdit]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        const payload = {
            judul: form.judul,
            penulis: form.penulis,
            penerbit: form.penerbit,
            tahun_terbit: Number(form.tahun_terbit),
            stok: Number(form.stok),
        };

        try {
            if (isEdit) {
                await updateBook(id, payload);
                alert("Data buku berhasil diperbarui!");
            } else {
                await createBook(payload);
                alert("Buku berhasil ditambahkan!");
            }

            navigate("/books");
        } catch (err) {
            const validationErrors = err.errors
                ? Object.values(err.errors).flat().join(", ")
                : "";

            setError(validationErrors || err.message || "Gagal menyimpan buku");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p className="p-10 text-center">Memuat data buku...</p>;
    }

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow">
                <h1 className="mb-6 text-2xl font-bold text-blue-700">
                    {isEdit ? "Edit Buku" : "Tambah Buku"}
                </h1>

                {error && (
                    <div className="mb-5 rounded-lg bg-red-100 p-3 text-red-700">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    {[
                        { name: "judul", label: "Judul Buku", type: "text" },
                        { name: "penulis", label: "Penulis", type: "text" },
                        { name: "penerbit", label: "Penerbit", type: "text" },
                        { name: "tahun_terbit", label: "Tahun Terbit", type: "number" },
                        { name: "stok", label: "Stok Buku", type: "number" },
                    ].map((field) => (
                        <div className="mb-5" key={field.name}>
                            <label className="mb-2 block font-medium">
                                {field.label}
                            </label>

                            <input
                                type={field.type}
                                name={field.name}
                                value={form[field.name]}
                                onChange={handleChange}
                                min={field.name === "stok" ? "0" : undefined}
                                required
                                className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                            />
                        </div>
                    ))}

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                        >
                            {saving ? "Menyimpan..." : "Simpan"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/books")}
                            className="rounded-lg bg-gray-200 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-300"
                        >
                            Batal
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
