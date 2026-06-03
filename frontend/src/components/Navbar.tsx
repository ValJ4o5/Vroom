import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div className="p-4 flex gap-4 border-b">
            <Link to="/">Home</Link>
            <Link to="/listings">Listings</Link>
            <Link to="/cars">Cars</Link>
            <Link to="/favorites">Favorites</Link>
            <Link to="/dashboard">Dashboard</Link>
        </div>
    );
}