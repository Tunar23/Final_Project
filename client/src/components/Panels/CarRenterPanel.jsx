import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext"; // ✅ AuthContext-dən import

function CarRenterPanel() {
  const [activePage, setActivePage] = useState("profile");
  const [cars, setCars] = useState([
    { id: 1, brand: "Toyota", model: "Crown", status: "Available" },
    { id: 2, brand: "Honda", model: "Civic", status: "Available" },
  ]);
  const [reservations, setReservations] = useState([]);
  const [newCar, setNewCar] = useState({ brand: "", model: "", status: "Available" });

  const { user, logout } = useAuth(); // ✅ useAuth ilə logout
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState(user || { username: "", email: "" });

  // ✅ Context logout
  const handleLogout = () => {
    logout(); // user və token context-də silinir
    navigate("/sign"); // signIn səhifəsinə yönləndir
  };

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(profileData)); // demo üçün localStorage
    alert("Profile updated! (localStorage ilə demo)");
  };

  const handleNewCarChange = (e) => {
    setNewCar({ ...newCar, [e.target.name]: e.target.value });
  };

  const handleAddCar = (e) => {
    e.preventDefault();
    setCars([...cars, { ...newCar, id: Date.now() }]);
    setNewCar({ brand: "", model: "", status: "Available" });
  };

  const handleBookCar = (car) => {
    const newReservation = {
      id: Date.now(),
      car: `${car.brand} ${car.model}`,
      customer: profileData.username,
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
    };
    setReservations([...reservations, newReservation]);
    alert(`Car booked: ${car.brand} ${car.model}`);
  };

  return (
    <>
      <div className="banner banner-profile flex justify-center items-center">
        <h2>My Profile</h2>
      </div>
      <div className="panels container my-[55px] flex gap-[30px]">
        {/* Sol menyu */}
        <div className="col-lg-4 w-[25%]">
          <div className="card-panel p-[25px]">
            <div className="username-area mb-[15px]">
              <h4>{profileData.username}</h4>
              <p>{profileData.email}</p>
            </div>
            <ul className="space-y-2">
              <li className="cursor-pointer hover:text-blue-500" onClick={() => setActivePage("profile")}>
                My Profile
              </li>
              <li className="cursor-pointer hover:text-blue-500" onClick={() => setActivePage("cars")}>
                My Cars
              </li>
              <li className="cursor-pointer hover:text-blue-500" onClick={() => setActivePage("reservations")}>
                Reservations
              </li>
              <li className="cursor-pointer hover:text-red-500" onClick={handleLogout}>
                Log Out
              </li>
            </ul>
          </div>
        </div>

        {/* Sağ hissə */}
        <div className="col-lg-8 w-[75%]">
          {activePage === "profile" && (
            <div className="p-5 shadow rounded bg-white">
              <h3 className="text-[28px] mb-4">My Profile</h3>
              <form onSubmit={handleProfileUpdate} className="space-y-3">
                <input
                  name="username"
                  value={profileData.username}
                  onChange={handleProfileChange}
                  className="form-control border p-2 w-full rounded"
                />
                <input
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  className="form-control border p-2 w-full rounded"
                />
                <button type="submit" className="btn-main mt-2">Update</button>
              </form>
            </div>
          )}

          {activePage === "cars" && (
            <div>
              <h3 className="text-[28px] mb-4">My Cars</h3>
              <form onSubmit={handleAddCar} className="mb-4 flex items-center gap-5">
                <input
                  name="brand"
                  placeholder="Brand"
                  value={newCar.brand}
                  onChange={handleNewCarChange}
                  className="form-control border p-2 rounded w-1/3"
                />
                <input
                  name="model"
                  placeholder="Model"
                  value={newCar.model}
                  onChange={handleNewCarChange}
                  className="form-control border p-2 rounded w-1/3"
                />
                <button type="submit" className="btn-main">Add Car</button>
              </form>
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th>ID</th>
                    <th>Brand</th>
                    <th>Model</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cars.map((car) => (
                    <tr key={car.id} className="bg-white hover:bg-gray-50">
                      <td>{car.id}</td>
                      <td>{car.brand}</td>
                      <td>{car.model}</td>
                      <td>{car.status}</td>
                      <td className="flex gap-2">
                        <button className="text-blue-600 hover:underline">Edit</button>
                        <button className="text-red-600 hover:underline">Delete</button>
                        <button className="text-green-600 hover:underline" onClick={() => handleBookCar(car)}>Book</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activePage === "reservations" && (
            <div>
              <h3 className="text-[28px] mb-4">Reservations</h3>
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th>Reservation ID</th>
                    <th>Car</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((res) => (
                    <tr key={res.id} className="bg-white hover:bg-gray-50">
                      <td>{res.id}</td>
                      <td>{res.car}</td>
                      <td>{res.customer}</td>
                      <td>{res.date}</td>
                      <td>{res.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default CarRenterPanel;
