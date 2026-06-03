import { Routes, Route } from "react-router-dom";import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Listings from "../pages/Listings";
import Cars from "../pages/Cars";
import Favorites from "../pages/Favorites";
import ProtectedRoute from "./ProtectedRoute";

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/favorites" element={<Favorites />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <div>Dashboard</div>
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}