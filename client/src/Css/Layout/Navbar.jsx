import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "../Responsive/navbar.css";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const dropdownRef = useRef();

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  // Dropdown xaric kliklənəndə bağlanması
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/sign");
  };

  // Role-based panel yönləndirməsi
  const goToDashboard = () => {
    if (!user) return;
    if (user.role === "Admin") navigate("/panel/admin");
    else if (user.role === "CarRenter") navigate("/panel/carrenter");
    else navigate("/panel/customer");
  };

  return (
    <header className="py-4 bg-[#202020]">
      <nav className="flex justify-between items-center container relative">
        <div className="logo">
          <img src="./public/logo-light.png" alt="Logo" />
        </div>

        <div className="links">
          <ul className={`nav-links ${isOpen ? "open" : ""}`}>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/cars">Cars</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>

            {/* Mobil görünüş üçün user */}
            {user ? (
              <li className="mobile-user" onClick={goToDashboard}>
                <span>{user.username}</span>
              </li>
            ) : (
              <li className="hidden btn">
                <Link to="/sign">Sign In</Link>
              </li>
            )}
          </ul>
        </div>

        {/* Desktop üçün dropdown */}
        <div className="relative hd" ref={dropdownRef}>
          {user ? (
            <span
              className="hd text-white font-medium cursor-pointer"
              onClick={toggleDropdown} // dropdown açılır
            >
              {user.username}
            </span>
          ) : (
            <Link to="/sign">
              <button className="btn text-white cursor-pointer font-medium">
                Sign In
              </button>
            </Link>
          )}

          {dropdownOpen && user && (
            <div className="absolute right-0 mt-2 w-40 bg-white text-black rounded shadow-lg z-50">
              <button
                onClick={() => {
                  goToDashboard();
                  setDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-gray-200"
              >
                My Profile
              </button>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-gray-200"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
