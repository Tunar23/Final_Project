import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { fetchData } from "../Api/carsApi";

export function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 6;
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const getCars = async () => {
      try {
        const data = await fetchData();
        if (Array.isArray(data)) {
          setCars(data);
        } else if (Array.isArray(data.cars)) {
          setCars(data.cars);
        } else if (Array.isArray(data.car)) {
          setCars(data.car);
        } else {
          setCars([]);
        }
      } catch (error) {
        console.error("Error loading cars:", error);
        setCars([]);
      } finally {
        setLoading(false);
      }
    };
    getCars();
  }, []);

  // Pagination
  const startIndex = (page - 1) * limit;
  const currentCars = cars.slice(startIndex, startIndex + limit);
  const totalPages = Math.ceil(cars.length / limit);

  const handleRentNow = () => {
    setShowModal(true);
    setTimeout(() => setShowModal(false), 2000);
  };

  return (
    <div className="p-6 container">
      <h2 className="text-3xl font-bold mb-6 text-center">Available Cars</h2>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {currentCars.map((car) => (
            <div
              key={car._id}
              className="relative bg-white rounded-2xl shadow-md overflow-hidden group hover:shadow-xl transition"
            >
              {/* Price badge */}
              <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-xl text-sm font-semibold shadow">
                ${car.dailyPrice}/day
              </div>

              {/* Car image */}
              <img
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
              />

              {/* Car info */}
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-1">
                  {car.brand} {car.model}
                </h2>
                <p className="text-gray-500 mb-3">{car.specs?.[0]?.year}</p>

                {/* Specs bar */}
                <div className="flex flex-wrap gap-3 text-gray-600 text-sm mb-4">
                  <span>⚙ {car.specs?.[0]?.transmission}</span>
                  <span>⛽ {car.specs?.[0]?.fuel || "Petrol"}</span>
                  <span>👥 {car.specs?.[0]?.seats || 4} Seats</span>
                </div>

                {/* Rent button */}
                <button
                  onClick={handleRentNow}
                  className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
                >
                  Rent Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-center mt-6 gap-2">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-4 py-2 border rounded-lg disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-4 py-2">
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-4 py-2 border rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-40">
          <div className="bg-white rounded-2xl shadow-lg p-6 relative w-80 text-center">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
            <p className="text-lg font-semibold">✅ Your request accepted!</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cars;
