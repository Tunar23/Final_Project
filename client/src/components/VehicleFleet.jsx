import { useEffect, useState } from "react";
import { fetchData } from "../Api/carsApi";
import { Link } from "react-router-dom";
import Aos from "aos";

const VehicleFleet = () => {
  const [cars, setCars] = useState([]);
  const [expanded, setExpanded] = useState({}); // Hər maşın üçün açıq/qapalı status

  useEffect(() => {
    Aos.init({
      duration: 1500,
      once: true,
    });
    const getCars = async () => {
      try {
        const data = await fetchData();

        if (!data || !Array.isArray(data.car)) {
          setCars([]);
          return;
        }

        const allCars = data.car;

        const sedans = allCars
          .filter((car) => car.categoryId?._id === "6893d0ed513cd33011549d7e")
          .slice(0, 1);

        const coupes = allCars
          .filter((car) => car.categoryId?._id === "6893d13f513cd33011549d80")
          .slice(0, 1);

        const suvs = allCars
          .filter((car) => car.categoryId?._id === "6893d17f513cd33011549d82")
          .slice(0, 1);

        setCars([...sedans, ...coupes, ...suvs]);
      } catch (error) {
        console.error("Xəta:", error);
        setCars([]);
      }
    };

    getCars();
  }, []);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "/default-car.jpg";
    if (imagePath.startsWith("http")) return imagePath;
    return `http://localhost:2202${imagePath.replace(/\\/g, "/")}`;
  };

  const truncateText = (text, maxLength) => {
    if (!text) return "";
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  const toggleReadMore = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="car-fleet container mb-[55px]" data-aos="zoom-in">
      <h2 className="fleet-title text-[#07183f]">Our Vehicle Fleet</h2>
      <div className="car-list">
        {cars.length === 0 ? (
          <p className="no-data">Maşın tapılmadı.</p>
        ) : (
          cars.map((car) => (
            <div key={car._id} className="car-card">
              <img
                src={getImageUrl(car.image)}
                alt={`${car.brand} ${car.model}`}
                className="car-image"
              />
              <div className="car-info">
                <h3>
                  {car.brand} {car.model}
                </h3>
                <p>
                  {expanded[car._id] ? car.about : truncateText(car.about, 120)}
                </p>
                <div className="flex items-center justify-between">
                  <div className="div-c">
                    <h4 className="text-[#07183f] text-[1.1rem]">
                      Daily Price
                    </h4>
                    <p>{car.dailyPrice}</p>
                  </div>
                  <Link to="/cars">
                    <button
                      className="read-more"
                      onClick={() => toggleReadMore(car._id)}
                    >
                      {expanded[car._id] ? "Read Less" : "Rent Now"}
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default VehicleFleet;
