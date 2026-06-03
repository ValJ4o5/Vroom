import { useEffect, useState } from "react";
import { getCars } from "../api/cars";

export default function Cars() {
    const [cars, setCars] = useState<any[]>([]);

    useEffect(() => {
        load();
    }, []);

    const load = async () => {
        const data = await getCars();
        setCars(data);
    };

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold">Cars</h1>

            <div className="grid grid-cols-3 gap-4 mt-6">
                {cars.map((car) => (
                    <div key={car.id} className="border p-4 rounded">
                        <h2 className="font-bold">
                            {car.brand} {car.model}
                        </h2>
                        <p>{car.year}</p>
                        <p>{car.fuel_type}</p>
                        <p>{car.mileage} km</p>
                    </div>
                ))}
            </div>
        </div>
    );
}