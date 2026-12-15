
const API_URL = import.meta.env.VITE_API_URL;

// Fungsi utama untuk mengirim permintaan ke Laravel
export async function apiRequest(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const isFormData = options.body instanceof FormData;

    const headers = {
        Accept: "application/json",
        ...options.headers,
    };

    // Menambahkan token jika tersedia
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    // Mengatur Content-Type untuk data JSON
    if (options.body && !isFormData) {
        headers["Content-Type"] = "application/json";
    }

    // Mengirim request ke Laravel
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    // Membaca respons dari Laravel
    const responseText = await response.text();

    let data = null;

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = { message: responseText };
        }
    }

    // Menangani respons jika terjadi error
    if (!response.ok) {
        const error = new Error(
            data?.message || "Terjadi kesalahan pada server"
        );

        error.status = response.status;
        error.errors = data?.errors || {};
        error.data = data;

        throw error;
    }

    return data;
}

// Fungsi untuk mengambil daftar buku
export function getBooks() {
    return apiRequest("/books");
}

// Fungsi untuk mengambil detail buku
export function getBook(id) {
    return apiRequest(`/books/${id}`);
}

// Fungsi untuk mengambil daftar peminjaman
export function getLoans() {
    return apiRequest("/loans");
}


 
// Menambahkan buku baru
export function createBook(formData) {
    return apiRequest("/books", {
        method: "POST",
        body: JSON.stringify(formData),
    });
}

// Mengubah data buku
export function updateBook(id, formData) {
    return apiRequest(`/books/${id}`, {
        method: "PATCH",
        body: JSON.stringify(formData),
    });
}

// Menghapus buku
export function deleteBook(id) {
    return apiRequest(`/books/${id}`, {
        method: "DELETE",
    });
}

// Mengunggah cover buku
export function uploadBookCover(id, file) {
    const formData = new FormData();
    formData.append("cover", file);

    return apiRequest(`/books/${id}/cover`, {
        method: "POST",
        body: formData,
    });
}

// Menghapus cover buku
export function deleteBookCover(id) {
    return apiRequest(`/books/${id}/cover`, {
        method: "DELETE",
    });
}
