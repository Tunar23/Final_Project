import { useEffect, useState } from "react";
import { fetchData } from "../Api/carsApi";


const VehicleFleet = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
  const getCars = async () => {
    try {
      const data = await fetchData();
      console.log("Gələn maşınlar:", data);

      if (!data || !Array.isArray(data.car)) {
        console.error("Data formatı düzgün deyil:", data);
        setCars([]);
        return;
      }

      const allCars = data.car;

      const sedans = allCars.filter(car => car.category?.toLowerCase() === "sedan").slice(0, 2);
      const coupes = allCars.filter(car => car.category?.toLowerCase() === "coupe").slice(0, 2);
      const suvs = allCars.filter(car => car.category?.toLowerCase() === "suv").slice(0, 1);

      const selectedCars = [...sedans, ...coupes, ...suvs];

      setCars(selectedCars);
    } catch (error) {
      console.error("Xəta:", error);
      setCars([]);
    }
  };

  getCars();
}, []);


  return (
    <div>
      <h2>Vehicle Fleet</h2>
      <div className="car-list">
        {cars.length === 0 ? (
          <p>Maşın tapılmadı.</p>
        ) : (
          cars.map((car) => (
            <div key={car._id} className="car-card">
              {car.image && (
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  width="300"
                  height="200"
                />
              )}
              <h3>{car.brand} {car.model}</h3>
              <p>Year: {car.year}</p>
              <p>Fuel: {car.fuel}</p>
              <p>Color: {car.color}</p>
              <p>Category: {car.category}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default VehicleFleet;
