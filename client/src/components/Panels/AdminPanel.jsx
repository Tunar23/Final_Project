import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [activePage, setActivePage] = useState("profile");
  const navigate = useNavigate(); // ✅ yönləndirmə üçün hook

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:2202/api/UserInfo/users");
        const data = await res.json();
        setUsers(data.users);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  // ✅ LogOut funksiyası
  const handleLogout = () => {
    localStorage.removeItem("token"); // əgər token saxlayırsansa silinsin
    sessionStorage.removeItem("token"); 
    navigate("/sign"); // login səhifəsinə yönləndir
  };

  return (
    <div>
      <div className="banner banner-profile flex justify-center items-center">
        <h2>My Profile</h2>
      </div>
      <div className="panels container my-[55px]">
        <div className="row flex items-center justify-between gap-[30px]">
          
          {/* ✅ Sol menyu */}
          <div className="col-lg-4">
            <div className="card-panel p-[25px]">
              <div className="username-area mb-[15px]">
                <h4>LevDixon</h4>
                <p>levDixon1990@gmail.com</p>
              </div>
              <div className="links-panel">
                <ul className="space-y-2">
                  <li className="cursor-pointer hover:text-blue-500" onClick={() => setActivePage("profile")}>
                    My Profile
                  </li>
                  <li className="cursor-pointer hover:text-blue-500" onClick={() => setActivePage("users")}>
                    User List
                  </li>
                  <li className="cursor-pointer hover:text-blue-500" onClick={() => setActivePage("orders")}>
                    Order List
                  </li>
                  <li className="cursor-pointer hover:text-red-500" onClick={handleLogout}>
                    Log Out
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* ✅ Sağ hissə */}
          <div className="col-lg-8 w-full">
            {activePage === "profile" && (
              <div className="p-5 shadow rounded bg-white">
                <h3 className="text-[28px] mb-4">My Profile</h3>
                <form className="space-y-3">
                  <div className="field-set">
                    <label className="block text-sm">Username</label>
                    <input type="text" defaultValue="LevDixon" className="form-control border p-2 w-full rounded"/>
                  </div>
                  <div className="field-set">
                    <label className="block text-sm">Email</label>
                    <input type="email" defaultValue="levDixon1990@gmail.com" className="form-control border p-2 w-full rounded"/>
                  </div>
                  <div className="botom">
                    <input type="Submit" id="Update" value={"Update"} className="btn-main" />
                  </div>
                </form>
              </div>
            )}

            {activePage === "users" && (
              <div>
                <h3 className="mb-[25px] text-[28px] text-[#07183f] text-center">User List</h3>
                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                  <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                      <tr>
                        <th className="px-6 py-3">Username</th>
                        <th className="px-6 py-3">Email</th>
                        <th className="px-6 py-3">Role</th>
                        <th className="px-6 py-3">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users && users.length > 0 ? (
                        users.map((user) => (
                          <tr key={user._id} className="bg-white hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                              {user.username}
                            </td>
                            <td className="px-6 py-4">{user.email}</td>
                            <td className="px-6 py-4">
                              <span
                                className={`px-2 py-1 rounded-full text-xs ${
                                  user.role === "admin"
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-green-100 text-green-700"
                                }`}
                              >
                                {user.role || "user"}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <button className="font-medium text-blue-600 hover:underline cursor-pointer">
                                Edit
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" className="px-6 py-4 text-center text-gray-500">
                            No users found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activePage === "orders" && (
              <div className="p-5 shadow rounded bg-white">
                <h3 className="text-[28px] mb-4">Order List</h3>
                <p>Burada user-lərin sifarişlərini göstərə bilərik...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
