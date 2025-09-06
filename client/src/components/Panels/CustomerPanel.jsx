import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../Api/API";

function CustomerPanel() {
  const [activePage, setActivePage] = useState("profile");
  const [orders, setOrders] = useState([]);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState(user || { username: "", email: "" });

  // ✅ logout funksiyası
  const handleLogout = () => {
    logout();
    navigate("/sign");
  };

  // ✅ profile update funksiyası (demo üçün localStorage)
  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(profileData));
    alert("Profile updated! (localStorage ilə demo)");
  };

  // ✅ orders fetch
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/orders"); // backend endpoint
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrders();
  }, []);

  return (
    <>
      <div className="banner banner-profile flex justify-center items-center">
        <h2>Customer Panel</h2>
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
              <li className="cursor-pointer hover:text-blue-500" onClick={() => setActivePage("orders")}>
                My Orders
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

          {activePage === "orders" && (
            <div>
              <h3 className="text-[28px] mb-4">My Orders</h3>
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                  <tr>
                    <th>Order ID</th>
                    <th>Car</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} className="bg-white hover:bg-gray-50">
                      <td>{order._id}</td>
                      <td>{order.carModel}</td>
                      <td>{order.date}</td>
                      <td>{order.status}</td>
                      <td className="flex gap-2">
                        <button className="text-blue-600 hover:underline">Edit</button>
                        <button className="text-red-600 hover:underline">Cancel</button>
                      </td>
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

export default CustomerPanel;
