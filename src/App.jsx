
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import BookForm from "./pages/BookForm";
import Loans from "./pages/Loans";
import NotFound from "./pages/NotFound";

export default function App() {
    return (
        <>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/books" element={<Books />} />
                <Route path="/books/:id" element={<BookDetail />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/books/create" element={<BookForm />} />
                    <Route path="/books/:id/edit" element={<BookForm />} />
                    <Route path="/loans" element={<Loans />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}
