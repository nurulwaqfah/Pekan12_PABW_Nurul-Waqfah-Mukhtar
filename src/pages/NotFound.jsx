
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
            <div className="text-center">
                <h1 className="text-8xl font-bold text-blue-700">
                    404
                </h1>

                <h2 className="mt-4 text-2xl font-bold text-gray-800">
                    Halaman Tidak Ditemukan
                </h2>

                <p className="mb-6 mt-3 text-gray-500">
                    Maaf, halaman yang kamu cari tidak tersedia.
                </p>

                <Link
                    to="/"
                    className="inline-block rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
                >
                    Kembali ke Beranda
                </Link>
            </div>
        </div>
    );
}
