import { useEffect, useState } from "react";
import { getListings } from "../api/listings";

export default function Listings() {
    const [listings, setListings] = useState<any[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        load();
    }, []);

    const load = async () => {
        const data = await getListings();
        setListings(data);
    };

    const filtered = listings.filter((l) =>
        l.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold">Listings</h1>

            <input
                className="border p-2 mt-4"
                placeholder="Search listings..."
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="grid grid-cols-3 gap-4 mt-6">
                {filtered.map((item) => (
                    <div key={item.id} className="border p-4 rounded">
                        <h2 className="font-bold">{item.title}</h2>
                        <p>{item.brand} {item.model}</p>
                        <p>{item.price} €</p>
                        <p>Seller: {item.seller_name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}