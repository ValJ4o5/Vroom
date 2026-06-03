import { useEffect, useState } from "react";
import { getFavorites } from "../api/favorites";

export default function Favorites() {
    const [favorites, setFavorites] = useState<any[]>([]);

    useEffect(() => {
        load();
    }, []);

    const load = async () => {
        const data = await getFavorites();
        setFavorites(data);
    };

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold">Favorites</h1>

            <div className="grid grid-cols-2 gap-4 mt-6">
                {favorites.map((fav) => (
                    <div key={fav.id} className="border p-4 rounded">
                        <h2>{fav.title}</h2>
                        <p>{fav.price} €</p>
                        <p>User: {fav.user_name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}